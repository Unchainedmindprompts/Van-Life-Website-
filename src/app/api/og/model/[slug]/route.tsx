import { ImageResponse } from "next/og";
import { NextResponse, type NextRequest } from "next/server";
import { getModelPage } from "@/lib/model-pages";
import { getPayloadProfile } from "@/lib/payload-calculator";
import { getVerifiedTelemetry } from "@/lib/spec-telemetry";
import { getStreetPriceIntelligence } from "@/lib/street-pricing";
import {
  formatVanName,
  getVehicleWing,
  vans,
  VEHICLE_WING_LABELS,
} from "@/lib/vans";

function formatCompactUsd(n: number): string {
  return `$${Math.round(n / 1000)}k`;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);

  if (!van || !content) {
    return NextResponse.json(
      { ok: false, error: `No verified model spec sheet found for "${slug}".` },
      { status: 404 }
    );
  }

  const telemetry = getVerifiedTelemetry(slug);
  const priceIntel = getStreetPriceIntelligence(slug);
  const payload = getPayloadProfile(slug);
  const displayName = formatVanName(van.maker, van.name);
  const wingLabel = VEHICLE_WING_LABELS[getVehicleWing(van)];
  const year = content.ledger.modelYear;

  const occcLabel = payload?.publishedOcccLbs
    ? `${payload.publishedOcccLbs.toLocaleString("en-US")} lb`
    : payload
      ? `~${payload.defaultStickerOcccLbs.toLocaleString("en-US")} lb`
      : "Verify VIN";

  const streetHeadline =
    van.orderStatus === "production-hiatus"
      ? "Orders Paused"
      : priceIntel?.architecture === "dealer-discounted-msrp"
        ? `~${formatCompactUsd(priceIntel.estimatedStreetLowUsd)}–${formatCompactUsd(priceIntel.estimatedStreetHighUsd)} Street`
        : "Direct / See-Through";

  const priceCaption =
    van.orderStatus === "production-hiatus"
      ? `${van.priceRange} Last MSRP`
      : priceIntel?.architecture === "dealer-discounted-msrp"
        ? `${van.priceRange} Published MSRP`
        : `${van.priceRange} Verified Base`;

  const metrics = [
    {
      label: "FRESH WATER",
      value: telemetry.freshShort,
      sub: van.bathroom,
    },
    {
      label: "HOUSE POWER",
      value: telemetry.batteryShort,
      sub: van.winterRating,
    },
    {
      label: "PAYLOAD (OCCC)",
      value: occcLabel,
      sub: payload?.publishedOcccLbs ? "Factory Published" : "Est. Sticker Base",
    },
    {
      label: "FOOTPRINT & DOOR",
      value: telemetry.garageShort,
      sub: `Sleeps ${van.sleepsDisplay} · ${van.drive}`,
    },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "1200px",
          height: "630px",
          backgroundColor: "#0F1417",
          color: "#F4F0E8",
          padding: "42px 52px",
          fontFamily: "sans-serif",
          border: "8px solid #1C252B",
        }}
      >
        {/* Top Authority Bar */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "18px",
            borderBottom: "3px solid #D95D24",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                backgroundColor: "#D95D24",
                color: "#F4F0E8",
                fontWeight: 800,
                fontSize: "20px",
                borderRadius: "4px",
              }}
            >
              SV
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.22em",
                  color: "#E5C899",
                  fontWeight: 700,
                }}
              >
                STARRY VAN · MANUFACTURER-VERIFIED SPEC LEDGER
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#9AA5AD",
                }}
              >
                {`starryvan.com/models/${slug}`}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              backgroundColor: "#161E24",
              border: "1px solid #2E3B44",
              borderRadius: "4px",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#E5C899",
              textTransform: "uppercase",
            }}
          >
            {`MY${year} · ${wingLabel}`}
          </div>
        </div>

        {/* Middle Model Title & Dual Price Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
            marginTop: "12px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
            }}
          >
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: "#D95D24",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              {van.chassis}
            </span>
            <span
              style={{
                fontSize: displayName.length > 28 ? "48px" : "56px",
                fontWeight: 900,
                lineHeight: 1.04,
                color: "#F4F0E8",
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
              }}
            >
              {displayName}
            </span>
            <span
              style={{
                fontSize: "19px",
                color: "#C4CCD2",
                marginTop: "14px",
                lineHeight: 1.35,
              }}
            >
              {content.tagline}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "22px 26px",
              backgroundColor: "#161E24",
              border: "2px solid #D95D24",
              borderRadius: "8px",
              minWidth: "285px",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                letterSpacing: "0.18em",
                color: "#E5C899",
                fontWeight: 700,
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              STREET VS. MSRP INTEL
            </span>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 900,
                color: "#F4F0E8",
                lineHeight: 1.1,
              }}
            >
              {streetHeadline}
            </span>
            <span
              style={{
                fontSize: "16px",
                color: "#E5C899",
                fontWeight: 600,
                marginTop: "8px",
              }}
            >
              {priceCaption}
            </span>
          </div>
        </div>

        {/* Bottom 4-Cell Verified Telemetry Strip */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "16px",
          }}
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                backgroundColor: "#161E24",
                border: "1px solid #2A353D",
                borderTop: "3px solid #E5C899",
                borderRadius: "6px",
                padding: "16px 18px",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#9AA5AD",
                  marginBottom: "6px",
                }}
              >
                {m.label}
              </span>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#F4F0E8",
                  lineHeight: 1.15,
                }}
              >
                {m.value}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#C4CCD2",
                  marginTop: "4px",
                }}
              >
                {m.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
