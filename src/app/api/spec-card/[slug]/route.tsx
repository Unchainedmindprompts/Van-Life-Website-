import { ImageResponse } from "next/og";
import { NextResponse, type NextRequest } from "next/server";
import { ORIGIN } from "@/lib/business";
import {
  buildListingSpecSections,
  getSpecCardSubject,
  resolveListingLedger,
  type VanListing,
} from "@/lib/listings";
import { buildQrSvgPath, generateQrMatrix } from "@/lib/qr-svg";
import { vans } from "@/lib/vans";

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > maxLen * 0.65 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.trimEnd()}…`;
}

function getStatusBadge(subject: VanListing): {
  label: string;
  bg: string;
  border: string;
  color: string;
} {
  if (subject.status === "reference-preview") {
    return {
      label: "SAMPLE WINDOW STICKER · NOT FOR SALE",
      bg: "#161D21",
      border: "#D95D24",
      color: "#F4F0E8",
    };
  }
  if (subject.listingMode === "build-slot") {
    return {
      label: "OPEN PRODUCTION SLOT · VERIFIED SPECS",
      bg: "#16241C",
      border: "#4B8F63",
      color: "#E8F5EC",
    };
  }
  if (subject.status === "pending") {
    return {
      label: "SALE PENDING · VERIFIED BUILD SHEET",
      bg: "#262015",
      border: "#D49B4B",
      color: "#F4F0E8",
    };
  }
  return {
    label: "STARRYVAN VERIFIED · 30-POINT BUILD SHEET",
    bg: "#16241C",
    border: "#4B8F63",
    color: "#E8F5EC",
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
      { ok: false, error: `No window-sticker subject found for "${slug}".` },
      { status: 404 }
    );
  }

  const badge = getStatusBadge(subject);
  const sections = buildListingSpecSections(subject);
  const ledger = resolveListingLedger(subject);
  const shortUrl = `${ORIGIN}/v/${subject.shortCode}`;
  const qrMatrix = generateQrMatrix(shortUrl);
  const qrSvg = buildQrSvgPath(qrMatrix, 2);

  // Pair 6 sections into 3 rows × 2 columns for an 8.5×11" Monroney layout (1360 × 1760)
  const sectionPairs = [
    [sections[0], sections[1]],
    [sections[2], sections[3]],
    [sections[4], sections[5]],
  ];

  const headers: Record<string, string> = {
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
  };

  if (request.nextUrl.searchParams.get("download") === "1") {
    const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "") || "van";
    headers["Content-Disposition"] =
      `attachment; filename="starryvan-window-sticker-${safeSlug}.png"`;
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "1360px",
          height: "1760px",
          backgroundColor: "#0F1417",
          color: "#F4F0E8",
          padding: "40px 46px",
          fontFamily: "sans-serif",
          border: "10px solid #1C252B",
        }}
      >
        {/* Top Monroney Signal Bar + Authority Crown */}
        <div style={{ display: "flex", flexDirection: "column" }}>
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
                  width: "48px",
                  height: "48px",
                  borderRadius: "6px",
                  backgroundColor: "#D95D24",
                  color: "#F4F0E8",
                  fontWeight: 900,
                  fontSize: "22px",
                  letterSpacing: "1px",
                }}
              >
                SV
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 900,
                    letterSpacing: "3.5px",
                    color: "#F4F0E8",
                  }}
                >
                  STARRY VAN
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 800,
                    letterSpacing: "2.2px",
                    color: "#E5D4B3",
                  }}
                >
                  MONRONEY WINDOW STICKER · 30-POINT VERIFIED BUILD SHEET
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "9px 18px",
                borderRadius: "6px",
                backgroundColor: badge.bg,
                border: `2px solid ${badge.border}`,
                color: badge.color,
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: "1.6px",
              }}
            >
              {badge.label}
            </div>
          </div>

          {/* Vehicle Identity + Price / Status Block */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              marginTop: "18px",
              paddingBottom: "16px",
              borderBottom: "1px solid #26323A",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                gap: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  letterSpacing: "2.2px",
                  color: "#E5D4B3",
                  textTransform: "uppercase",
                }}
              >
                {`${subject.year} · ${subject.maker.toUpperCase()} · ${subject.location.city.toUpperCase()}, ${subject.location.state.toUpperCase()}`}
              </span>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 900,
                  lineHeight: 1.1,
                  color: "#FFFFFF",
                }}
              >
                {truncateText(subject.title, 56)}
              </span>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "10px",
                  marginTop: "6px",
                }}
              >
                {[
                  `${subject.chassisPlatform}${subject.wheelbaseInches ? ` ${subject.wheelbaseInches}"` : ""}`,
                  `Drivetrain: ${subject.drivetrain}`,
                  `Sleeps ${subject.sleeps}`,
                  subject.garageDoorFit,
                  subject.seller.type,
                ].map((pill) => (
                  <div
                    key={pill}
                    style={{
                      display: "flex",
                      padding: "5px 12px",
                      borderRadius: "4px",
                      backgroundColor: "#161D21",
                      border: "1px solid #2A3740",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#E5D4B3",
                    }}
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                justifyContent: "center",
                backgroundColor: "#161D21",
                border: "2px solid #2F3E48",
                borderTop: "4px solid #D95D24",
                borderRadius: "8px",
                padding: "14px 22px",
                minWidth: "285px",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  color: "#A4B2BC",
                }}
              >
                {subject.status === "reference-preview"
                  ? "SAMPLE DOSSIER STATUS"
                  : subject.listingMode === "build-slot"
                    ? "BASE BUILD PRICING"
                    : "VERIFIED ASKING PRICE"}
              </span>
              <span
                style={{
                  fontSize: subject.priceUsd !== null ? "34px" : "21px",
                  fontWeight: 900,
                  color: "#E5D4B3",
                  marginTop: "4px",
                }}
              >
                {truncateText(subject.priceLabel, 30)}
              </span>
              {ledger ? (
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#93C5A3",
                    marginTop: "4px",
                  }}
                >
                  {`New OEM Baseline: ${ledger.van.msrp}`}
                </span>
              ) : (
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#9AA7B0",
                    marginTop: "4px",
                  }}
                >
                  {truncateText(subject.seller.name, 48)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 6-Category, 30-Line-Item Monroney Specification Grid (3 × 2) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            flex: 1,
            marginTop: "16px",
            marginBottom: "16px",
          }}
        >
          {sectionPairs.map((pair, rIdx) => (
            <div
              key={rIdx}
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "16px",
                flex: 1,
              }}
            >
              {pair.map((section) => (
                <div
                  key={section.code}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    backgroundColor: "#151C20",
                    border: "1.5px solid #26333B",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  {/* Section Title Bar */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "10px",
                      backgroundColor: "#1B252B",
                      padding: "10px 16px",
                      borderBottom: "1.5px solid #2B3942",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 900,
                        color: "#D95D24",
                        letterSpacing: "1.5px",
                      }}
                    >
                      {section.code}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 900,
                        letterSpacing: "1.6px",
                        color: "#E5D4B3",
                        textTransform: "uppercase",
                      }}
                    >
                      {section.title}
                    </span>
                  </div>

                  {/* 5 Dense Monroney Spec Rows */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1,
                      padding: "8px 16px",
                    }}
                  >
                    {section.rows.map((row, idx) => (
                      <div
                        key={row.label}
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "baseline",
                          justifyContent: "space-between",
                          gap: "12px",
                          paddingTop: "6px",
                          paddingBottom: "6px",
                          borderBottom:
                            idx < section.rows.length - 1
                              ? "1px solid #1F2A31"
                              : "none",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "#9AA8B2",
                            width: "176px",
                            flexShrink: 0,
                          }}
                        >
                          {row.label}
                        </span>
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "#F4F0E8",
                            textAlign: "right",
                            flex: 1,
                            lineHeight: 1.24,
                          }}
                        >
                          {truncateText(row.value, 98)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Scannable QR Code & Live Dossier Verification Footer */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            padding: "18px 24px",
            borderRadius: "10px",
            backgroundColor: "#161D21",
            border: "2px solid #D95D24",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "6px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: "2px",
                color: "#D95D24",
              }}
            >
              SCAN QR OR VISIT SHORT LINK FOR FULL 4K GALLERY &amp; RIVAL MSRP COMPARISON
            </span>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "0.4px",
              }}
            >
              {`StarryVan.com/v/${subject.shortCode}`}
            </span>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#B6C2CA",
              }}
            >
              {`Independent ${vans.length}-Model Class B & 4x4 Fact Ledger · Real OCCC Payload & 48V A/C Runtime Math · Post Falls, ID`}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#FFFFFF",
              padding: "8px",
              borderRadius: "8px",
              width: "126px",
              height: "126px",
              flexShrink: 0,
            }}
          >
            <svg
              width="110"
              height="110"
              viewBox={`0 0 ${qrSvg.viewBoxSize} ${qrSvg.viewBoxSize}`}
            >
              <rect
                width={qrSvg.viewBoxSize}
                height={qrSvg.viewBoxSize}
                fill="#FFFFFF"
              />
              <path d={qrSvg.pathD} fill="#0F1417" />
            </svg>
          </div>
        </div>
      </div>
    ),
    {
      width: 1360,
      height: 1760,
      headers,
    }
  );
}
