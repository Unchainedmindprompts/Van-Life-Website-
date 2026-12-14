import { NextResponse, type NextRequest } from "next/server";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildListingSpecSections,
  getSpecCardSubject,
  resolveListingLedger,
} from "@/lib/listings";
import { buildQrSvgPath, generateQrMatrix } from "@/lib/qr-svg";
import { vans } from "@/lib/vans";

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Renders a razor-sharp, printable 8.5×11" (US Letter Portrait) Monroney Lot & Overland-Show
 * Window Sticker with vector QR code and 1-click browser `Print / Save as PDF` support.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const subject = getSpecCardSubject(slug);

  if (!subject) {
    return NextResponse.json(
      { ok: false, error: `No window sticker found for "${slug}".` },
      { status: 404 }
    );
  }

  const sections = buildListingSpecSections(subject);
  const ledger = resolveListingLedger(subject);
  const shortUrl = `${ORIGIN}/v/${subject.shortCode}`;
  const qrSvg = buildQrSvgPath(generateQrMatrix(shortUrl), 2);
  const backHref =
    subject.status === "reference-preview"
      ? "/sell#live-listing-preview"
      : `/for-sale/${subject.slug}`;

  const statusTag =
    subject.status === "reference-preview"
      ? "SAMPLE WINDOW STICKER · NOT FOR SALE"
      : subject.listingMode === "build-slot"
        ? "OPEN PRODUCTION SLOT · VERIFIED SPECS"
        : "STARRYVAN VERIFIED · 30-POINT BUILD SHEET";

  const sectionsHtml = sections
    .map(
      (sec) => `
      <section class="spec-box">
        <div class="spec-head">
          <span class="spec-code">${escapeHtml(sec.code)}</span>
          <span class="spec-title">${escapeHtml(sec.title)}</span>
        </div>
        <table class="spec-table">
          <tbody>
            ${sec.rows
              .map(
                (r) => `
              <tr>
                <th>${escapeHtml(r.label)}</th>
                <td>${escapeHtml(r.value)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
    )
    .join("");

  const upgradesHtml =
    subject.upgradesOverStock && subject.upgradesOverStock.length > 0
      ? `
      <div class="upgrades-bar">
        <strong>DOCUMENTED UPGRADES &amp; OPTIONS:</strong>
        <span>${subject.upgradesOverStock.map(escapeHtml).join("  •  ")}</span>
      </div>`
      : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>${escapeHtml(subject.title)} — Printable 8.5×11" Window Sticker | Starry Van</title>
  <style>
    @page {
      size: letter portrait;
      margin: 0.28in;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background: #0F1417;
      color: #14191D;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar {
      max-width: 8.5in;
      margin: 18px auto 12px;
      padding: 12px 16px;
      background: #161D21;
      border: 1px solid #2A3740;
      border-top: 3px solid #D95D24;
      border-radius: 6px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      color: #F4F0E8;
    }
    .toolbar-left { font-size: 13px; color: #C9D2D9; }
    .toolbar-actions { display: flex; gap: 10px; align-items: center; }
    .btn-print {
      background: #D95D24;
      color: #FFFFFF;
      border: none;
      padding: 9px 18px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn-back {
      color: #E5D4B3;
      text-decoration: none;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 8px 12px;
      border: 1px solid #33434E;
      border-radius: 4px;
    }
    .sheet {
      width: 8.0in;
      margin: 0 auto 28px;
      background: #FAF8F4;
      border: 2.5px solid #0F1417;
      padding: 0.24in 0.26in;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    .crown {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #0F1417;
      color: #F4F0E8;
      padding: 10px 14px;
      border-bottom: 3px solid #D95D24;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .sv-badge {
      background: #D95D24;
      color: #FFFFFF;
      font-weight: 900;
      font-size: 14px;
      padding: 5px 8px;
      border-radius: 3px;
      letter-spacing: 0.08em;
    }
    .brand-title {
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.18em;
    }
    .brand-sub {
      font-size: 9.5px;
      color: #E5D4B3;
      letter-spacing: 0.15em;
      font-weight: 700;
      display: block;
      margin-top: 2px;
    }
    .status-pill {
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.14em;
      padding: 5px 10px;
      border: 1.5px solid #D95D24;
      border-radius: 3px;
      color: #F4F0E8;
    }
    .hero-row {
      display: flex;
      justify-content: space-between;
      align-items: stretch;
      gap: 16px;
      padding: 11px 0;
      border-bottom: 1.5px solid #D5CFC2;
    }
    .veh-meta {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #9A3B12;
      margin-bottom: 3px;
    }
    .veh-title {
      font-size: 21px;
      font-weight: 900;
      line-height: 1.12;
      color: #0F1417;
      margin: 0 0 6px;
    }
    .pills {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .pill {
      font-size: 9.5px;
      font-weight: 700;
      padding: 2.5px 7px;
      background: #ECE7DC;
      border: 1px solid #CFC8B8;
      border-radius: 3px;
      color: #1A2228;
    }
    .price-box {
      min-width: 195px;
      background: #0F1417;
      color: #F4F0E8;
      border-top: 3px solid #D95D24;
      padding: 8px 13px;
      border-radius: 4px;
      text-align: right;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .price-kicker {
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 0.15em;
      color: #A9B6BF;
    }
    .price-val {
      font-size: 19px;
      font-weight: 900;
      color: #E5D4B3;
      margin-top: 2px;
    }
    .price-sub {
      font-size: 9px;
      color: #93C5A3;
      margin-top: 2px;
      font-weight: 700;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
      margin-top: 10px;
    }
    .spec-box {
      border: 1px solid #C8C1B2;
      border-radius: 4px;
      background: #FFFFFF;
      overflow: hidden;
    }
    .spec-head {
      background: #161D21;
      color: #F4F0E8;
      padding: 5px 9px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .spec-code {
      color: #D95D24;
      font-weight: 900;
      font-size: 10px;
      letter-spacing: 0.1em;
    }
    .spec-title {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #E5D4B3;
    }
    .spec-table {
      width: 100%;
      border-collapse: collapse;
    }
    .spec-table tr + tr {
      border-top: 1px solid #EAE5DA;
    }
    .spec-table th {
      text-align: left;
      font-size: 9.5px;
      font-weight: 700;
      color: #54616B;
      padding: 4.5px 8px;
      width: 39%;
      vertical-align: top;
    }
    .spec-table td {
      text-align: right;
      font-size: 9.8px;
      font-weight: 700;
      color: #0F1417;
      padding: 4.5px 8px;
      line-height: 1.28;
      vertical-align: top;
    }
    .upgrades-bar {
      margin-top: 9px;
      padding: 6px 10px;
      background: #F0ECE2;
      border: 1px solid #CFC8B8;
      border-left: 3px solid #D95D24;
      font-size: 9.5px;
      line-height: 1.35;
      color: #1B2329;
    }
    .upgrades-bar strong {
      letter-spacing: 0.08em;
      margin-right: 6px;
      color: #9A3B12;
    }
    .qr-footer {
      margin-top: 10px;
      background: #0F1417;
      color: #F4F0E8;
      border: 1.5px solid #0F1417;
      border-top: 3px solid #D95D24;
      border-radius: 4px;
      padding: 9px 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }
    .qr-kicker {
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.15em;
      color: #D95D24;
      text-transform: uppercase;
    }
    .qr-url {
      font-size: 17px;
      font-weight: 900;
      color: #FFFFFF;
      margin: 2px 0;
    }
    .qr-sub {
      font-size: 9px;
      color: #B6C2CA;
    }
    .qr-box {
      background: #FFFFFF;
      padding: 4px;
      border-radius: 4px;
      width: 74px;
      height: 74px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    @media print {
      body { background: #FFFFFF; }
      .no-print { display: none !important; }
      .sheet {
        width: 100%;
        margin: 0;
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div class="toolbar-left">
      <strong>8.5×11" Printable Lot &amp; Overland-Show Window Sticker</strong> — Fits 1 US Letter page cleanly (enable "Background graphics" in print dialog).
    </div>
    <div class="toolbar-actions">
      <a class="btn-back" href="${escapeHtml(backHref)}">&larr; Back to Dossier</a>
      <button class="btn-print" type="button" onclick="window.print()">Print / Save 8.5×11" PDF</button>
    </div>
  </div>

  <main class="sheet">
    <header class="crown">
      <div class="brand">
        <span class="sv-badge">SV</span>
        <div>
          <span class="brand-title">STARRY VAN</span>
          <span class="brand-sub">MONRONEY WINDOW STICKER · 30-POINT VERIFIED BUILD SHEET</span>
        </div>
      </div>
      <span class="status-pill">${escapeHtml(statusTag)}</span>
    </header>

    <div class="hero-row">
      <div>
        <div class="veh-meta">${escapeHtml(`${subject.year} · ${subject.maker} · ${subject.location.city}, ${subject.location.state}`)}</div>
        <h1 class="veh-title">${escapeHtml(subject.title)}</h1>
        <div class="pills">
          <span class="pill">${escapeHtml(`${subject.chassisPlatform}${subject.wheelbaseInches ? ` ${subject.wheelbaseInches}"` : ""}`)}</span>
          <span class="pill">${escapeHtml(`Drivetrain: ${subject.drivetrain}`)}</span>
          <span class="pill">${escapeHtml(`Sleeps ${subject.sleeps}`)}</span>
          <span class="pill">${escapeHtml(subject.garageDoorFit)}</span>
          <span class="pill">${escapeHtml(`${subject.seller.name} (${subject.seller.type})`)}</span>
        </div>
      </div>

      <div class="price-box">
        <span class="price-kicker">${
          subject.status === "reference-preview"
            ? "SAMPLE DOSSIER STATUS"
            : subject.listingMode === "build-slot"
              ? "BASE BUILD PRICING"
              : "VERIFIED ASKING PRICE"
        }</span>
        <span class="price-val">${escapeHtml(subject.priceLabel)}</span>
        <span class="price-sub">${
          ledger
            ? escapeHtml(`New OEM Baseline: ${ledger.van.msrp}`)
            : escapeHtml(`Verified by ${BUSINESS.name}`)
        }</span>
      </div>
    </div>

    <div class="grid">
      ${sectionsHtml}
    </div>

    ${upgradesHtml}

    <footer class="qr-footer">
      <div>
        <div class="qr-kicker">Scan QR Code For Live 4K Photo Gallery, Payload Calculator &amp; Side-by-Side Rival Comparison</div>
        <div class="qr-url">StarryVan.com/v/${escapeHtml(subject.shortCode)}</div>
        <div class="qr-sub">Independent ${vans.length}-Model Class B &amp; 4x4 Fact Ledger · Verified OCCC Payload &amp; 48V A/C Math · ${escapeHtml(BUSINESS.address.display)}</div>
      </div>
      <div class="qr-box">
        <svg width="66" height="66" viewBox="0 0 ${qrSvg.viewBoxSize} ${qrSvg.viewBoxSize}" aria-label="QR Code to ${escapeHtml(shortUrl)}">
          <rect width="${qrSvg.viewBoxSize}" height="${qrSvg.viewBoxSize}" fill="#FFFFFF" />
          <path d="${qrSvg.pathD}" fill="#0F1417" />
        </svg>
      </div>
    </footer>
  </main>
</body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": "noindex",
    },
  });
}
