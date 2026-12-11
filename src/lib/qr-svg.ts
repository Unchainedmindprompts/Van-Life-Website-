/**
 * Zero-dependency ISO/IEC 18004 QR Code matrix generator (Byte mode, ECC Level M, Versions 1–6).
 * Generates scannable QR matrices for `https://starryvan.com/v/<code>` Monroney Window Stickers
 * in both `next/og` Satori PNGs and printable 8.5×11" vector SVG lot stickers.
 */

interface VersionSpec {
  version: number;
  size: number;
  totalDataBytes: number; // ECC Level M
  ecBytesPerBlock: number;
  numBlocks1: number;
  dataBytesBlock1: number;
  numBlocks2: number;
  dataBytesBlock2: number;
  alignmentCenters: number[];
}

// ISO/IEC 18004 Table 9 — ECC Level M specifications for Versions 1 through 6
const VERSION_SPECS_M: VersionSpec[] = [
  { version: 1, size: 21, totalDataBytes: 16, ecBytesPerBlock: 10, numBlocks1: 1, dataBytesBlock1: 16, numBlocks2: 0, dataBytesBlock2: 0, alignmentCenters: [] },
  { version: 2, size: 25, totalDataBytes: 28, ecBytesPerBlock: 16, numBlocks1: 1, dataBytesBlock1: 28, numBlocks2: 0, dataBytesBlock2: 0, alignmentCenters: [6, 18] },
  { version: 3, size: 29, totalDataBytes: 44, ecBytesPerBlock: 26, numBlocks1: 1, dataBytesBlock1: 44, numBlocks2: 0, dataBytesBlock2: 0, alignmentCenters: [6, 22] },
  { version: 4, size: 33, totalDataBytes: 64, ecBytesPerBlock: 18, numBlocks1: 2, dataBytesBlock1: 32, numBlocks2: 0, dataBytesBlock2: 0, alignmentCenters: [6, 26] },
  { version: 5, size: 37, totalDataBytes: 86, ecBytesPerBlock: 24, numBlocks1: 2, dataBytesBlock1: 43, numBlocks2: 0, dataBytesBlock2: 0, alignmentCenters: [6, 30] },
  { version: 6, size: 41, totalDataBytes: 108, ecBytesPerBlock: 16, numBlocks1: 4, dataBytesBlock1: 27, numBlocks2: 0, dataBytesBlock2: 0, alignmentCenters: [6, 34] },
];

// GF(256) log/exp tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const rem = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecCount - 1] = 0;
    for (let j = 0; j < ecCount; j++) {
      rem[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return rem;
}

function encodeCodewords(payload: Uint8Array, spec: VersionSpec): Uint8Array {
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  // Mode indicator: Byte mode (0100), 8-bit character count for V1–V9
  pushBits(0b0100, 4);
  pushBits(payload.length, 8);
  for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);

  const maxBits = spec.totalDataBytes * 8;
  const terminator = Math.min(4, maxBits - bits.length);
  pushBits(0, terminator);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = new Uint8Array(spec.totalDataBytes);
  for (let i = 0; i < bits.length / 8; i++) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
    dataBytes[i] = b;
  }
  let padToggle = true;
  for (let i = bits.length / 8; i < spec.totalDataBytes; i++) {
    dataBytes[i] = padToggle ? 0xec : 0x11;
    padToggle = !padToggle;
  }

  // Split into blocks and compute Reed-Solomon EC bytes
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  for (let i = 0; i < spec.numBlocks1; i++) {
    const block = dataBytes.slice(offset, offset + spec.dataBytesBlock1);
    offset += spec.dataBytesBlock1;
    dataBlocks.push(block);
    ecBlocks.push(rsEncode(block, spec.ecBytesPerBlock));
  }
  for (let i = 0; i < spec.numBlocks2; i++) {
    const block = dataBytes.slice(offset, offset + spec.dataBytesBlock2);
    offset += spec.dataBytesBlock2;
    dataBlocks.push(block);
    ecBlocks.push(rsEncode(block, spec.ecBytesPerBlock));
  }

  // Interleave data blocks then EC blocks
  const out: number[] = [];
  const maxDataLen = Math.max(spec.dataBytesBlock1, spec.dataBytesBlock2);
  for (let col = 0; col < maxDataLen; col++) {
    for (const blk of dataBlocks) {
      if (col < blk.length) out.push(blk[col]);
    }
  }
  for (let col = 0; col < spec.ecBytesPerBlock; col++) {
    for (const blk of ecBlocks) {
      out.push(blk[col]);
    }
  }
  return new Uint8Array(out);
}

function computeFormatBits(eccLevelBits: number, mask: number): number {
  const data = (eccLevelBits << 3) | mask;
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((rem >>> i) & 1) {
      rem ^= 0x537 << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

export function generateQrMatrix(text: string): boolean[][] {
  const payload = new TextEncoder().encode(text);
  // Byte mode needs 4 (mode) + 8 (len) = 12 bits overhead -> totalDataBytes - 2 max bytes
  const spec = VERSION_SPECS_M.find((s) => payload.length <= s.totalDataBytes - 2);
  if (!spec) {
    throw new Error(`QR text length (${payload.length}) exceeds Version 6 capacity`);
  }

  const n = spec.size;
  const modules: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false));
  const isFunc: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false));

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      modules[r][c] = dark;
      isFunc[r][c] = true;
    }
  };

  // Finder patterns + white separators
  const drawFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
        const dark = dist !== 2 && dist !== 4;
        setFunc(top + dr, left + dc, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const centers = spec.alignmentCenters;
  for (let i = 0; i < centers.length; i++) {
    for (let j = 0; j < centers.length; j++) {
      if (
        (i === 0 && j === 0) ||
        (i === 0 && j === centers.length - 1) ||
        (i === centers.length - 1 && j === 0)
      ) {
        continue;
      }
      const cr = centers[i];
      const cc = centers[j];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFunc(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
    }
  }

  // Reserve format info modules & dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) {
    if (!isFunc[8][n - 1 - i]) setFunc(8, n - 1 - i, false);
    if (!isFunc[n - 1 - i][8]) setFunc(n - 1 - i, 8, false);
  }
  setFunc(n - 8, 8, true);

  // Place data & EC bits in upward/downward 2-column zig-zag
  const codewords = encodeCodewords(payload, spec);
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let vert = 0; vert < n; vert++) {
      const r = upward ? n - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          modules[r][c] = dark;
        }
      }
    }
  }

  const writeFormat = (grid: boolean[][], mask: number) => {
    // ECC Level M indicator bits = 00
    const bits = computeFormatBits(0b00, mask);
    const getBit = (idx: number) => ((bits >>> idx) & 1) === 1;

    // Copy 1: around top-left finder (bits 0..5 up col 8, 6..8 around corner, 9..14 left along row 8)
    for (let i = 0; i <= 5; i++) grid[i][8] = getBit(i);
    grid[7][8] = getBit(6);
    grid[8][8] = getBit(7);
    grid[8][7] = getBit(8);
    for (let i = 9; i <= 14; i++) grid[8][14 - i] = getBit(i);

    // Copy 2: top-right horizontal (bits 0..7) + bottom-left vertical (bits 8..14)
    for (let i = 0; i <= 7; i++) grid[8][n - 1 - i] = getBit(i);
    for (let i = 8; i <= 14; i++) grid[n - 15 + i][8] = getBit(i);
    grid[n - 8][8] = true;
  };

  const maskFn = (mask: number, r: number, c: number): boolean => {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  };

  const scorePenalty = (grid: boolean[][]): number => {
    let penalty = 0;
    // Run-length penalty (rows & cols)
    for (let i = 0; i < n; i++) {
      let runR = 1;
      let runC = 1;
      for (let j = 1; j < n; j++) {
        if (grid[i][j] === grid[i][j - 1]) {
          runR++;
          if (runR === 5) penalty += 3;
          else if (runR > 5) penalty += 1;
        } else runR = 1;

        if (grid[j][i] === grid[j - 1][i]) {
          runC++;
          if (runC === 5) penalty += 3;
          else if (runC > 5) penalty += 1;
        } else runC = 1;
      }
    }
    // 2x2 same-color block penalty
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }
    return penalty;
  };

  let bestGrid = modules;
  let bestScore = Number.POSITIVE_INFINITY;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = modules.map((row, r) =>
      row.map((val, c) => (!isFunc[r][c] && maskFn(mask, r, c) ? !val : val))
    );
    writeFormat(candidate, mask);
    const score = scorePenalty(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestGrid = candidate;
    }
  }

  return bestGrid;
}

/**
 * Converts a QR boolean matrix into a compact single-path SVG `d` string
 * (with quiet zone `margin` modules) for crisp rendering in both HTML and Satori (`next/og`).
 */
export function buildQrSvgPath(matrix: boolean[][], margin = 2): {
  viewBoxSize: number;
  pathD: string;
} {
  const n = matrix.length;
  const viewBoxSize = n + margin * 2;
  const parts: string[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) {
        parts.push(`M${c + margin} ${r + margin}h1v1h-1z`);
      }
    }
  }
  return { viewBoxSize, pathD: parts.join("") };
}
