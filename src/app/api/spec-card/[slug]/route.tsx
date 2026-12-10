import { ImageResponse } from "next/og";
import { NextResponse, type NextRequest } from "next/server";
import {
  estimateOffGridAcHours,
  getSpecCardSubject,
  type VanListing,
} from "@/lib/listings";

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1).trimEnd()}…`;
}

function getStatusBadge(subject: VanListing): {
  label: string;
  bg: string;
  border: string;
  color: string;
} {
  if (subject.status === "reference-preview") {
    return {
      label: "SAMPLE DOSSIER PREVIEW · NOT FOR SALE",
      bg: "#1b2328",
      border: "#D95D24",
      color: "#F4F0E8",
    };
  }
  if (subject.listingMode === "build-slot") {
    return {
      label: "OPEN BUILD SLOT · VERIFIED SPECS",
      bg: "#1b2820",
      border: "#528a65",
      color: "#e2f2e7",
    };
  }
  if (subject.status === "pending") {
    return {
      label: "SALE PENDING · VERIFIED LISTING",
      bg: "#2b2416",
      border: "#d49b4b",
      color: "#f5efe6",
    };
  }
  return {
    label: "VERIFIED LISTING · STARRY VAN",
    bg: "#1b2820",
    border: "#528a65",
    color: "#e2f2e7",
  };
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const subject = getSpecCardSubject(slug);

  if (!subject) {
    return NextResponse.json(
      { ok: false, error: `No spec-card subject found for "${slug}".` },
      { status: 404 }
    );
  }

  const badge = getStatusBadge(subject);
  const powerHeadline =
    subject.lithiumKwh !== null
      ? `${subject.lithiumKwh} kWh (${subject.chemistry})`
      : subject.chemistry;
  const powerSub =
    subject.lithiumKwh !== null
      ? `${truncateText(subject.batterySystemLabel, 48)} · ${estimateOffGridAcHours(subject.lithiumKwh)}`
      : truncateText(subject.batterySystemLabel, 68);

  const waterHeadline =
    subject.freshWaterGal !== null
      ? `${subject.freshWaterGal} gal Fresh${
          subject.grayWaterGal !== null ? ` · ${subject.grayWaterGal} gal Gray` : ""
        }`
      : `Toilet: ${subject.toiletType}`;
  const waterSub =
    subject.freshWaterGal !== null
      ? `Toilet: ${subject.toiletType}${
          subject.blackOrCassetteGal
            ? ` (${subject.blackOrCassetteGal} gal)`
            : ""
        }`
      : "Custom / per-build tank capacities — verify build sheet";

  const cards: {
    eyebrow: string;
    headline: string;
    detail: string;
  }[][] = [
    [
      {
        eyebrow: "01 · HOUSE LITHIUM POWER",
        headline: truncateText(powerHeadline, 36),
        detail: powerSub,
      },
      {
        eyebrow: "02 · GARAGE DOOR & LENGTH",
        headline: subject.garageDoorFit,
        detail: `Length: ${truncateText(subject.exteriorLengthDisplay, 32)} · Height: ${truncateText(subject.exteriorHeightDisplay, 32)}`,
      },
    ],
    [
      {
        eyebrow: "03 · INTERIOR STANDING & SLEEP",
        headline: truncateText(subject.interiorStandingHeightDisplay, 36),
        detail: `Sleeps ${subject.sleeps}${
          subject.gearGarageClearanceInches
            ? ` · ${subject.gearGarageClearanceInches}" gear garage height`
            : " · Verified cabin layout"
        }`,
      },
      {
        eyebrow: "04 · WATER & TOILET SYSTEM",
        headline: truncateText(waterHeadline, 36),
        detail: truncateText(waterSub, 68),
      },
    ],
    [
      {
        eyebrow: "05 · WINTER / SKI TIER",
        headline: truncateText(
          subject.winterTier.replace(/\s*\([^)]*\)/, ""),
          36
        ),
        detail: truncateText(subject.heatingSystem, 68),
      },
      {
        eyebrow: "06 · CHASSIS & DRIVETRAIN",
        headline: `${subject.chassisPlatform.replace("Mercedes-Benz ", "MB ")} · ${subject.drivetrain}`,
        detail: `${
          subject.wheelbaseInches
            ? `${subject.wheelbaseInches}" Wheelbase · `
            : ""
        }${subject.condition} · ${subject.seller.type}`,
      },
    ],
  ];

  const headers: Record<string, string> = {
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
  };

  if (request.nextUrl.searchParams.get("download") === "1") {
    const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "") || "van";
    headers["Content-Disposition"] =
      `attachment; filename="starryvan-spec-card-${safeSlug}.png"`;
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "1200px",
          height: "1200px",
          backgroundColor: "#0F1417",
          color: "#F4F0E8",
          padding: "46px 50px",
          fontFamily: "sans-serif",
          border: "8px solid #1C252B",
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "22px",
            borderBottom: "2px solid #2c2925",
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
                width: "44px",
                height: "44px",
                borderRadius: "8px",
                backgroundColor: "#D95D24",
                color: "#F4F0E8",
                fontWeight: 900,
                fontSize: "20px",
                letterSpacing: "1px",
              }}
            >
              SV
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "19px",
                  fontWeight: 800,
                  letterSpacing: "3px",
                  color: "#f5efe6",
                }}
              >
                STARRY VAN
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  color: "#E5D4B3",
                }}
              >
                VERIFIED DIGITAL BUILD SHEET
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 18px",
              borderRadius: "999px",
              backgroundColor: badge.bg,
              border: `2px solid ${badge.border}`,
              color: badge.color,
              fontSize: "14px",
              fontWeight: 800,
              letterSpacing: "1.6px",
            }}
          >
            {badge.label}
          </div>
        </div>

        {/* Title + Pills + Price Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            marginTop: "22px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                gap: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "2.2px",
                  color: "#c2854c",
                  textTransform: "uppercase",
                }}
              >
                {`${subject.year} · ${subject.maker.toUpperCase()}`}
              </span>
              <span
                style={{
                  fontSize: "40px",
                  fontWeight: 900,
                  lineHeight: 1.12,
                  color: "#f5efe6",
                }}
              >
                {truncateText(subject.title, 48)}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                justifyContent: "center",
                backgroundColor: "#1e1c1a",
                border: "2px solid #3a352f",
                borderRadius: "14px",
                padding: "14px 22px",
                minWidth: "280px",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  color: "#a89f91",
                }}
              >
                {subject.status === "reference-preview"
                  ? "SHOWCASE STATUS"
                  : subject.listingMode === "build-slot"
                    ? "BUILD PRICING"
                    : "VERIFIED PRICE"}
              </span>
              <span
                style={{
                  fontSize: subject.priceUsd !== null ? "32px" : "21px",
                  fontWeight: 900,
                  color: "#e5a96f",
                  marginTop: "4px",
                }}
              >
                {truncateText(subject.priceLabel, 30)}
              </span>
            </div>
          </div>

          {/* Metadata Pills */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                padding: "7px 15px",
                borderRadius: "8px",
                backgroundColor: "#22201d",
                border: "1px solid #38332d",
                fontSize: "15px",
                fontWeight: 700,
                color: "#e6dfd3",
              }}
            >
              {`${subject.chassisPlatform}${
                subject.wheelbaseInches ? ` ${subject.wheelbaseInches}"` : ""
              }`}
            </div>
            <div
              style={{
                display: "flex",
                padding: "7px 15px",
                borderRadius: "8px",
                backgroundColor: "#22201d",
                border: "1px solid #38332d",
                fontSize: "15px",
                fontWeight: 700,
                color: "#e5a96f",
              }}
            >
              {`Drivetrain: ${subject.drivetrain}`}
            </div>
            <div
              style={{
                display: "flex",
                padding: "7px 15px",
                borderRadius: "8px",
                backgroundColor: "#22201d",
                border: "1px solid #38332d",
                fontSize: "15px",
                fontWeight: 700,
                color: "#e6dfd3",
              }}
            >
              {`${subject.location.city}, ${subject.location.state}`}
            </div>
            {subject.buildSlotWindow ? (
              <div
                style={{
                  display: "flex",
                  padding: "7px 15px",
                  borderRadius: "8px",
                  backgroundColor: "#1b2820",
                  border: "1px solid #528a65",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#d4eddc",
                }}
              >
                {subject.buildSlotWindow}
              </div>
            ) : null}
          </div>
        </div>

        {/* 2x3 Standardized Spec Grid */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            flex: 1,
            justifyContent: "center",
          }}
        >
          {cards.map((row, rIdx) => (
            <div
              key={rIdx}
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "16px",
                flex: 1,
              }}
            >
              {row.map((cell, cIdx) => (
                <div
                  key={cIdx}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    flex: 1,
                    backgroundColor: "#161D21",
                    border: "2px solid #26323A",
                    borderRadius: "12px",
                    padding: "22px 24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 800,
                        letterSpacing: "2px",
                        color: "#E5D4B3",
                      }}
                    >
                      {cell.eyebrow}
                    </span>
                    <span
                      style={{
                        fontSize: "26px",
                        fontWeight: 900,
                        color: "#f5efe6",
                        lineHeight: 1.2,
                      }}
                    >
                      {cell.headline}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#bdb4a6",
                      lineHeight: 1.35,
                    }}
                  >
                    {cell.detail}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Authoritative Bottom Dossier Verification Strip */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "22px",
            padding: "22px 28px",
            borderRadius: "12px",
            backgroundColor: "#D95D24",
            color: "#F4F0E8",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: "2px",
                color: "#F4F0E8",
                opacity: 0.9,
              }}
            >
              INDEPENDENT FACTORY-BENCHMARKED DOSSIER
            </span>
            <span
              style={{
                fontSize: "21px",
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              FULL VERIFIED BUILD SHEET &amp; RIVAL COMPARISON &rarr;
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 22px",
              borderRadius: "8px",
              backgroundColor: "#0F1417",
              color: "#F4F0E8",
              fontSize: "23px",
              fontWeight: 900,
              letterSpacing: "0.5px",
            }}
          >
            {`StarryVan.com/v/${subject.shortCode}`}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 1200,
      headers,
    }
  );
}
