import test from "node:test";
import assert from "node:assert/strict";
import {
  buildGarageAgentActionUrl,
  buildGarageBoardShareUrl,
  buildPartnerGarageShareUrl,
  decodeGarageShareToken,
  encodeGarageShareToken,
  evaluateKitPersonalFit,
  evaluateListingPersonalFit,
  evaluateModelPersonalFit,
  EMPTY_GARAGE_STATE,
  isSampleGarageBoard,
  parseGarageIncomingAction,
  pickBestComparedFitId,
  resolveGarageAgentQuery,
  SAMPLE_GARAGE_BUILD_BOARD,
  summarizeSavedProfileChips,
} from "../src/lib/buyer-garage.ts";
import { FOUNDER_REFERENCE_SHOWCASE } from "../src/lib/listings.ts";
import { vans } from "../src/lib/vans.ts";

const SKI_DOG_COUPLE_PROFILE = {
  answers: {
    usage: "multiweek",
    terrain: "gravel",
    chassis: "sprinter-only",
    fuel: "highway-passes-lean-diesel",
    party: "couple",
    pets: "unplugged-ac-safety",
    winter: "serious",
    bathroom: "flexible",
    budget: "200to275",
    timeline: "soon",
    priority: "offroad",
  },
  vehicleScope: "all",
  garageDoorLimit: "12ft",
  updatedAt: "2026-12-10T20:00:00.000Z",
};

const FAMILY_SHORT_TRIP_10FT_PROFILE = {
  answers: {
    usage: "weekend",
    terrain: "pavement",
    chassis: "no-sprinter",
    fuel: "short-trips-lean-gas",
    party: "group",
    pets: "unplugged-ac-safety",
    winter: "occasional",
    bathroom: "full",
    budget: "150to200",
    timeline: "now",
    priority: "value",
  },
  vehicleScope: "class-b-van",
  garageDoorLimit: "10ft",
  updatedAt: "2026-12-10T20:00:00.000Z",
};

test("evaluateModelPersonalFit strictly enforces calm 2+2 rule across all 27 verified models", () => {
  for (const profile of [SKI_DOG_COUPLE_PROFILE, FAMILY_SHORT_TRIP_10FT_PROFILE]) {
    for (const van of vans) {
      const res = evaluateModelPersonalFit(van, profile);
      assert.ok(res, `expected evaluation for ${van.id}`);
      assert.ok(
        res.wins.length >= 1 && res.wins.length <= 2,
        `${van.id} wins length (${res.wins.length}) must be 1..2`
      );
      assert.ok(
        res.watchOuts.length <= 2,
        `${van.id} watchOuts length (${res.watchOuts.length}) must be <= 2`
      );
      assert.equal(res.verdict.includes("undefined"), false);
    }
  }
});

test("evaluateModelPersonalFit dynamically flips Pros vs. Hard Conflicts based on saved buyer profile", () => {
  // Storyteller Overland MODE (Four-season + Sprinter AWD + 8.4 kWh Li + $192,206 + 12-ft shop) = Strong fit, 0 conflicts
  const modeForCouple = evaluateModelPersonalFit(
    "storyteller-overland-mode",
    SKI_DOG_COUPLE_PROFILE
  );
  assert.ok(modeForCouple);
  assert.equal(modeForCouple.conflictCount, 0);
  assert.equal(modeForCouple.tier, "strong-fit");

  // Storyteller MODE for Family + No-Sprinter + Rigid Wet Bath = Hard Conflict
  const modeForFamily = evaluateModelPersonalFit(
    "storyteller-overland-mode",
    FAMILY_SHORT_TRIP_10FT_PROFILE
  );
  assert.ok(modeForFamily);
  assert.equal(modeForFamily.tier, "hard-conflict");
  assert.ok(modeForFamily.conflictCount >= 2);
  assert.equal(modeForFamily.watchOuts[0].severity, "conflict");

  // AGM base battery (Thor Tellaro) flags Hard Conflict when pets need unplugged solo A/C
  const tellaroPetConflict = evaluateModelPersonalFit(
    "thor-tellaro",
    SKI_DOG_COUPLE_PROFILE
  );
  assert.ok(tellaroPetConflict);
  assert.ok(
    tellaroPetConflict.watchOuts.some(
      (w) => w.severity === "conflict" && /unplugged|chassis/i.test(w.label)
    )
  );

  // Storyteller GXV HILT (12' 7") flags 12-ft RV shop door conflict (requires 14-ft bay)
  const hiltIn12Ft = evaluateModelPersonalFit(
    "storyteller-gxv-hilt",
    SKI_DOG_COUPLE_PROFILE
  );
  assert.ok(hiltIn12Ft);
  assert.equal(hiltIn12Ft.tier, "hard-conflict");
});

test("pickBestComparedFitId crowns a clear winner for the buyer's profile", () => {
  const evals = [
    evaluateModelPersonalFit("remote-vans-oasis", SKI_DOG_COUPLE_PROFILE),
    evaluateModelPersonalFit("thor-tellaro", SKI_DOG_COUPLE_PROFILE),
  ];
  assert.equal(pickBestComparedFitId(evals), "remote-vans-oasis");
});

test("evaluateListingPersonalFit scores vehicle listings and QR scans against saved preferences", () => {
  const sampleUnit = {
    ...FOUNDER_REFERENCE_SHOWCASE,
    status: "available",
    priceUsd: 189000,
    priceLabel: "$189,000",
    lithiumKwh: 12.8,
    chemistry: "LiFePO4 / Lithium",
    exteriorHeightInches: 130,
    winterTier: "True 4-Season (Heated Interior Plumbing)",
    drivetrain: "AWD",
  };

  const fit12Ft = evaluateListingPersonalFit(sampleUnit, SKI_DOG_COUPLE_PROFILE);
  assert.ok(fit12Ft);
  assert.equal(fit12Ft.conflictCount, 0);
  assert.ok(fit12Ft.wins.length <= 2);
  assert.ok(fit12Ft.watchOuts.length <= 2);

  const fit10Ft = evaluateListingPersonalFit(
    sampleUnit,
    FAMILY_SHORT_TRIP_10FT_PROFILE
  );
  assert.ok(fit10Ft);
  assert.equal(fit10Ft.tier, "hard-conflict");
});

test("encodeGarageShareToken and decodeGarageShareToken round-trip spouse/friend links cleanly", () => {
  const original = {
    profile: SKI_DOG_COUPLE_PROFILE,
    savedModels: [
      "remote-vans-oasis",
      "storyteller-overland-mode",
      "winnebago-revel",
    ],
    savedListings: [],
  };

  const token = encodeGarageShareToken(original);
  assert.ok(
    token.length < 50,
    `expected compact SMS-friendly token (<50 chars), got ${token.length}: ${token}`
  );

  const decoded = decodeGarageShareToken(token);
  assert.ok(decoded);
  assert.deepEqual(decoded.savedModels, original.savedModels);
  assert.deepEqual(decoded.profile?.answers, original.profile.answers);
  assert.equal(decoded.profile?.garageDoorLimit, "12ft");

  const shareUrl = buildPartnerGarageShareUrl("https://starryvan.com", original);
  assert.ok(
    shareUrl.startsWith(
      "https://starryvan.com/compare?vans=remote-vans-oasis,storyteller-overland-mode,winnebago-revel&g=v1."
    )
  );

  const chips = summarizeSavedProfileChips(SKI_DOG_COUPLE_PROFILE);
  assert.ok(chips.includes("Pets · Unplugged A/C"));
  assert.ok(chips.includes("12-Ft RV Bay"));
});

test("Garage Build Board share codec round-trips kits, Pinterest pins, notes, and Builder Notebook", () => {
  const token = encodeGarageShareToken(SAMPLE_GARAGE_BUILD_BOARD);
  const decoded = decodeGarageShareToken(token);
  assert.ok(decoded);
  assert.deepEqual(decoded.savedModels, SAMPLE_GARAGE_BUILD_BOARD.savedModels);
  assert.deepEqual(decoded.savedKits, SAMPLE_GARAGE_BUILD_BOARD.savedKits);
  assert.equal(decoded.savedPins?.length, 2);
  assert.equal(
    decoded.savedPins?.[0]?.url,
    "https://www.methodracewheels.com/products/703-matte-black"
  );
  assert.ok(
    decoded.itemNotes?.["kit:method-901-703-hd-van-wheels"]?.includes("AI bot")
  );
  assert.ok(decoded.builderNotebook?.includes("Golden Retriever"));

  const boardUrl = buildGarageBoardShareUrl(
    "https://starryvan.com",
    SAMPLE_GARAGE_BUILD_BOARD
  );
  assert.ok(boardUrl.startsWith("https://starryvan.com/garage?g=v1."));
});

test("AI assistant & Share-Sheet resolver maps Method 901 wheels, kits, and URLs with garage-door physics", () => {
  const methodMatch = resolveGarageAgentQuery("Method 901 wheels");
  assert.equal(methodMatch?.kind, "kit");
  assert.equal(methodMatch?.slug, "method-901-703-hd-van-wheels");

  const ripMatch = resolveGarageAgentQuery("Agile RIP kit");
  assert.equal(ripMatch?.kind, "kit");
  assert.equal(ripMatch?.slug, "agile-rip-kit-sprinter-awd");

  const revelMatch = resolveGarageAgentQuery("Winnebago Revel");
  assert.equal(revelMatch?.kind, "model");
  assert.equal(revelMatch?.slug, "winnebago-revel");

  // Physics checks: +2.0" RIP lift warns on 10-ft door, Method 901 has 0" height penalty
  const rip10Ft = evaluateKitPersonalFit(
    "agile-rip-kit-sprinter-awd",
    FAMILY_SHORT_TRIP_10FT_PROFILE
  );
  assert.equal(rip10Ft.status, "caution");
  assert.match(rip10Ft.label, /10-Ft Door Alert/);

  const method12Ft = evaluateKitPersonalFit(
    "method-901-703-hd-van-wheels",
    SKI_DOG_COUPLE_PROFILE
  );
  assert.equal(method12Ft.status, "win");

  // Agent Action URL builder + parser
  const built = buildGarageAgentActionUrl("https://starryvan.com", {
    query: "Method 901 wheels",
    note: "For our Sprinter 3500 dually",
  });
  assert.ok(built.actionUrl.includes("add_kit=method-901-703-hd-van-wheels"));
  const parsedBot = parseGarageIncomingAction(
    new URL(built.actionUrl).searchParams
  );
  assert.deepEqual(parsedBot?.kitsToAdd, ["method-901-703-hd-van-wheels"]);
  assert.equal(parsedBot?.noteForAddedItem, "For our Sprinter 3500 dually");

  // Android PWA Web Share Target parser (`?title=...&text=Check+this+out+https://...`)
  const shareParams = new URLSearchParams({
    title: "2024 Sprinter 144 AWD Build",
    text: "Check out this galley layout https://www.rvtrader.com/listing/sprinter-144-awd-12345",
  });
  const parsedShare = parseGarageIncomingAction(shareParams);
  assert.equal(
    parsedShare?.pinToAdd?.url,
    "https://www.rvtrader.com/listing/sprinter-144-awd-12345"
  );
  assert.equal(parsedShare?.pinToAdd?.category, "van-listing");

  // Sample Garage demo detection distinguishes sample board from empty or user boards
  assert.equal(isSampleGarageBoard(SAMPLE_GARAGE_BUILD_BOARD), true);
  assert.equal(isSampleGarageBoard(EMPTY_GARAGE_STATE), false);
});
