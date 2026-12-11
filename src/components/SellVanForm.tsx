"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import {
  ampHoursToKwh,
  classifyGarageDoorFit,
  estimateOffGridAcHours,
  type NominalBatteryVolts,
} from "@/lib/listings";
import { validateInquiry } from "@/lib/inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";

const VOLT_CHOICES: { value: NominalBatteryVolts; label: string }[] = [
  { value: 12.8, label: "12.8V LiFePO4 (Standard 12V)" },
  { value: 12, label: "12V Nominal / AGM" },
  { value: 25.6, label: "25.6V LiFePO4 (24V System)" },
  { value: 24, label: "24V Nominal" },
  { value: 48, label: "48V Nominal" },
  { value: 51.2, label: "51.2V Lithionics / Server-Rack" },
];

export default function SellVanForm() {
  const [sellerType, setSellerType] = useState(
    "Authorized Dealer / Floor Salesperson"
  );
  const [listingMode, setListingMode] = useState("Turnkey Van Ready Now");
  const [year, setYear] = useState("2026");
  const [makeModel, setMakeModel] = useState("");
  const [chassis, setChassis] = useState("Mercedes-Benz Sprinter");
  const [drivetrain, setDrivetrain] = useState("AWD");
  const [askingPrice, setAskingPrice] = useState("");
  const [location, setLocation] = useState("");

  const [calcAh, setCalcAh] = useState("320");
  const [calcVolts, setCalcVolts] = useState<NominalBatteryVolts>(12.8);
  const [batteryLabel, setBatteryLabel] = useState("");

  const [roofHeightInches, setRoofHeightInches] = useState("");
  const [interiorHeight, setInteriorHeight] = useState("");
  const [waterAndToilet, setWaterAndToilet] = useState("");
  const [winterHeating, setWinterHeating] = useState("");

  const [photoOrListingUrl, setPhotoOrListingUrl] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [errorText, setErrorText] = useState("");

  const computedKwh = useMemo(() => {
    const ah = Number.parseFloat(calcAh);
    if (!Number.isFinite(ah) || ah <= 0) return null;
    return ampHoursToKwh(ah, calcVolts);
  }, [calcAh, calcVolts]);

  const computedGarageFit = useMemo(() => {
    const raw = roofHeightInches.trim();
    if (!raw) return null;
    const inches = Number.parseFloat(raw);
    if (!Number.isFinite(inches) || inches <= 0) return null;
    return classifyGarageDoorFit(inches);
  }, [roofHeightInches]);

  function applyCalculatorToBatteryField() {
    if (computedKwh === null) return;
    setBatteryLabel(
      `${computedKwh} kWh (${calcAh}Ah @ ${calcVolts}V · ${estimateOffGridAcHours(
        computedKwh
      )})`
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorText("");

    if (!makeModel.trim() || !askingPrice.trim() || !location.trim()) {
      setStatus("error");
      setErrorText(
        "Please include the Year/Make/Model, Asking or Base Build Price, and City/State."
      );
      return;
    }

    const effectiveBattery =
      batteryLabel.trim() ||
      (computedKwh !== null
        ? `${computedKwh} kWh (${calcAh}Ah @ ${calcVolts}V)`
        : "Not provided yet");

    const effectiveRoof = roofHeightInches.trim()
      ? `${roofHeightInches.trim()}" (${computedGarageFit ?? "Measure Exact Rig"})`
      : "Not measured yet";

    const formattedSummary = [
      `StarryVan Founding Listing Submission`,
      `Seller Type: ${sellerType} | Mode: ${listingMode}`,
      `Vehicle / Slot: ${year.trim()} ${makeModel.trim()}`,
      `Chassis & Drive: ${chassis} · ${drivetrain}`,
      `Price: ${askingPrice.trim()} | Location: ${location.trim()}`,
      `House Power: ${effectiveBattery}`,
      `Measured Roof Height: ${effectiveRoof} | Standing Height: ${interiorHeight.trim() || "TBD"}`,
      `Water & Toilet: ${waterAndToilet.trim() || "TBD"}`,
      `Winter Heating: ${winterHeating.trim() || "TBD"}`,
      `Photos / Existing URL: ${photoOrListingUrl.trim() || "Will email"}`,
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const checked = validateInquiry({
      name,
      email,
      topic: "builder-press",
      message: formattedSummary,
      website: botcheck,
    });

    if (!checked.ok) {
      setStatus("error");
      setErrorText(checked.error);
      return;
    }

    setStatus("sending");
    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key) {
        const res = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `StarryVan Listing Submission (${listingMode}): ${year.trim()} ${makeModel.trim()}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck,
          fields: {
            topic: "StarryVan Listing Submission",
            seller_type: sellerType,
            listing_mode: listingMode,
            vehicle_year_make_model: `${year.trim()} ${makeModel.trim()}`,
            chassis_and_drivetrain: `${chassis} · ${drivetrain}`,
            asking_or_base_price: askingPrice.trim(),
            location_city_state: location.trim(),
            normalized_house_battery: effectiveBattery,
            exterior_roof_height_inches: effectiveRoof,
            interior_standing_height: interiorHeight.trim() || "TBD",
            water_and_toilet: waterAndToilet.trim() || "TBD",
            winter_heating: winterHeating.trim() || "TBD",
            photo_folder_or_listing_url:
              photoOrListingUrl.trim() || "Not provided",
            phone: phone.trim() || "Not provided",
            notes: notes.trim() || "None",
          },
        });

        if (res.ok) {
          setStatus("done");
        } else {
          setStatus("error");
          setErrorText(
            `${res.error} Please email ${BUSINESS.email} directly.`
          );
        }
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: checked.data.name,
          email: checked.data.email,
          topic: "builder-press",
          message: formattedSummary,
          website: botcheck,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setErrorText(
          typeof data.error === "string"
            ? data.error
            : `Submission service is temporarily unavailable. Please email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setStatus("error");
      setErrorText(
        `Could not reach the submission service. Please email ${BUSINESS.email} directly.`
      );
    }
  }

  if (status === "done") {
    return (
      <div className="bg-basalt text-chalk border border-alpine-bright/45 rounded-sm overflow-hidden shadow-xl">
        <div className="h-[3px] w-full bg-alpine-bright" aria-hidden="true" />
        <div className="p-8 text-center">
          <p className="font-display font-extrabold uppercase text-3xl text-chalk mb-2">
            Founding Listing Received ✓
          </p>
          <p className="text-chalk/80 text-sm leading-relaxed max-w-lg mx-auto">
            Thanks, {name.trim()}. Mark reviews every founding partner listing
            personally in {BUSINESS.address.display}, prepares your{" "}
            <strong className="text-chalk">30-Point Verified Dossier</strong>,
            and will send your live{" "}
            <strong className="text-chalk">/for-sale</strong> link +{" "}
            <strong className="text-chalk">
              Printable 8.5×11&Prime; Monroney Window Sticker (with QR code)
            </strong>{" "}
            to <strong className="text-champagne">{email.trim()}</strong>.
          </p>
        </div>
      </div>
    );
  }

  const inputCls =
    "w-full bg-chalk border border-ink/20 rounded-sm px-4 py-3 text-ink text-sm placeholder:text-ink-muted/60 focus:border-signal focus:outline-none";

  const darkInputCls =
    "w-full bg-basalt-deep border border-white/20 rounded-sm px-3.5 py-2.5 text-chalk font-mono text-sm placeholder:text-chalk/40 focus:border-signal focus:outline-none";

  const labelCls =
    "block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-2";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-6 md:p-8 space-y-6">
        <div aria-hidden="true" className="hidden">
          <label>
            Botcheck
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
            />
          </label>
        </div>

        {/* Row 1: Seller Type & Listing Mode */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="block">
            <span className={labelCls}>Seller / Partner Track *</span>
            <select
              value={sellerType}
              onChange={(e) => setSellerType(e.target.value)}
              className={inputCls}
            >
              <option>Authorized Dealer / Floor Salesperson</option>
              <option>Custom Van Builder / Upfitter</option>
              <option>Private Owner / Consignment</option>
            </select>
          </label>

          <label className="block">
            <span className={labelCls}>Listing Mode *</span>
            <select
              value={listingMode}
              onChange={(e) => setListingMode(e.target.value)}
              className={inputCls}
            >
              <option>Turnkey Van Ready Now</option>
              <option>Open 2026 / 2027 Custom Build Slot</option>
              <option>Private Owner Sale</option>
            </select>
          </label>
        </div>

        {/* Row 2: Year, Make/Model, Price */}
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-5">
          <label className="sm:col-span-1 block">
            <span className={labelCls}>Year *</span>
            <input
              type="text"
              required
              maxLength={10}
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2026"
              className={inputCls}
            />
          </label>

          <label className="sm:col-span-3 block">
            <span className={labelCls}>
              Make, Model &amp; Floor Plan / Slot *
            </span>
            <input
              type="text"
              required
              maxLength={140}
              value={makeModel}
              onChange={(e) => setMakeModel(e.target.value)}
              placeholder="e.g. Remote Vans Friday Series · Sprinter 144 AWD"
              className={inputCls}
            />
          </label>

          <label className="sm:col-span-2 block">
            <span className={labelCls}>Asking / Base Build Price *</span>
            <input
              type="text"
              required
              maxLength={80}
              value={askingPrice}
              onChange={(e) => setAskingPrice(e.target.value)}
              placeholder="e.g. $189,500"
              className={inputCls}
            />
          </label>
        </div>

        {/* Row 3: Chassis, Drivetrain, Location */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <label className="block">
            <span className={labelCls}>Chassis Platform *</span>
            <select
              value={chassis}
              onChange={(e) => setChassis(e.target.value)}
              className={inputCls}
            >
              <option>Mercedes-Benz Sprinter</option>
              <option>Ford Transit</option>
              <option>Ram ProMaster</option>
              <option>Ford F-350 / Ram 5500 / Other</option>
            </select>
          </label>

          <label className="block">
            <span className={labelCls}>Drivetrain *</span>
            <select
              value={drivetrain}
              onChange={(e) => setDrivetrain(e.target.value)}
              className={inputCls}
            >
              <option>AWD</option>
              <option>4x4 Low-Range</option>
              <option>RWD</option>
              <option>FWD</option>
            </select>
          </label>

          <label className="block">
            <span className={labelCls}>Location (City, State) *</span>
            <input
              type="text"
              required
              maxLength={100}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Post Falls, ID or Spokane, WA"
              className={inputCls}
            />
          </label>
        </div>

        {/* Tactical Basalt Live Ah x Volts -> kWh Cockpit */}
        <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden">
          <div className="h-[3px] w-16 bg-signal" aria-hidden="true" />
          <div className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne">
                  Built-In Battery Normalizer (Ah &times; Volts &rarr; kWh)
                </p>
                <p className="text-xs text-chalk/70">
                  Spec sheet lists amp-hours instead of kWh? Convert it in one
                  click so buyers see usable off-grid A/C hours.
                </p>
              </div>
              {computedKwh !== null && (
                <button
                  type="button"
                  onClick={applyCalculatorToBatteryField}
                  className="px-3.5 py-2 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shrink-0 cursor-pointer"
                >
                  Apply {computedKwh} kWh &darr;
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center mb-4">
              <label className="sm:col-span-4 block">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/70 mb-1">
                  Amp-Hours (Ah)
                </span>
                <input
                  type="number"
                  min="0"
                  step="10"
                  value={calcAh}
                  onChange={(e) => setCalcAh(e.target.value)}
                  className={darkInputCls}
                />
              </label>

              <label className="sm:col-span-5 block">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/70 mb-1">
                  System Voltage
                </span>
                <select
                  value={calcVolts}
                  onChange={(e) =>
                    setCalcVolts(Number(e.target.value) as NominalBatteryVolts)
                  }
                  className={darkInputCls}
                >
                  {VOLT_CHOICES.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="sm:col-span-3 bg-basalt-deep border border-white/14 rounded-xs px-3.5 py-2.5">
                <span className="block font-mono text-[9px] font-semibold tracking-[0.18em] uppercase text-chalk/60">
                  Normalized Energy
                </span>
                <span className="block font-display font-extrabold text-2xl text-champagne leading-none mt-0.5">
                  {computedKwh !== null ? `${computedKwh} kWh` : "—"}
                </span>
                <span className="block font-mono text-[10px] text-alpine-bright mt-0.5 truncate">
                  {estimateOffGridAcHours(computedKwh)}
                </span>
              </div>
            </div>

            <label className="block">
              <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
                House Battery, Inverter &amp; Alternator Spec
              </span>
              <input
                type="text"
                maxLength={200}
                value={batteryLabel}
                onChange={(e) => setBatteryLabel(e.target.value)}
                placeholder={
                  computedKwh !== null
                    ? `e.g. ${computedKwh} kWh (${calcAh}Ah @ ${calcVolts}V) + 3,000W Victron + 2nd alternator`
                    : "e.g. 16.8 kWh 51.2V Lithionics + 3,000W inverter"
                }
                className={darkInputCls}
              />
            </label>
          </div>
        </div>

        {/* Dimensions, Water, Winter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="block">
            <span className={labelCls}>
              Measured Exterior Roof Height (Inches, Optional)
            </span>
            <input
              type="number"
              min="70"
              max="165"
              step="0.5"
              value={roofHeightInches}
              onChange={(e) => setRoofHeightInches(e.target.value)}
              placeholder="e.g. 114 or 126 (to top of A/C)"
              className={inputCls}
            />
            {computedGarageFit && (
              <span className="block font-mono text-xs text-alpine mt-1.5">
                Auto-classified garage fit: <strong>{computedGarageFit}</strong>
              </span>
            )}
          </label>

          <label className="block">
            <span className={labelCls}>
              Interior Standing Height (Optional)
            </span>
            <input
              type="text"
              maxLength={80}
              value={interiorHeight}
              onChange={(e) => setInteriorHeight(e.target.value)}
              placeholder="e.g. 6 ft 3 in (75 in)"
              className={inputCls}
            />
          </label>

          <label className="block">
            <span className={labelCls}>
              Fresh / Gray Water &amp; Toilet Type
            </span>
            <input
              type="text"
              maxLength={140}
              value={waterAndToilet}
              onChange={(e) => setWaterAndToilet(e.target.value)}
              placeholder="e.g. 30 gal fresh / 24 gal gray · Cassette or Dry-Flush"
              className={inputCls}
            />
          </label>

          <label className="block">
            <span className={labelCls}>
              Winter Heating &amp; Tank Protection
            </span>
            <input
              type="text"
              maxLength={140}
              value={winterHeating}
              onChange={(e) => setWinterHeating(e.target.value)}
              placeholder="e.g. Rixen / Timberline diesel hydronic + inside fresh tank"
              className={inputCls}
            />
          </label>
        </div>

        <label className="block">
          <span className={labelCls}>
            Photo Folder or Existing Dealer / Builder Listing URL
          </span>
          <input
            type="url"
            maxLength={400}
            value={photoOrListingUrl}
            onChange={(e) => setPhotoOrListingUrl(e.target.value)}
            placeholder="https://... (Dealer VDP, Google Drive, Dropbox, or iCloud shared album)"
            className={inputCls}
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <label className="block">
            <span className={labelCls}>Your Name *</span>
            <input
              type="text"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Chris Anderson"
              className={inputCls}
            />
          </label>

          <label className="block">
            <span className={labelCls}>Work or Direct Email *</span>
            <input
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@dealership.com"
              className={inputCls}
            />
          </label>

          <label className="block">
            <span className={labelCls}>Phone (Optional)</span>
            <input
              type="tel"
              maxLength={40}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(208) 555-0199"
              className={inputCls}
            />
          </label>
        </div>

        <label className="block">
          <span className={labelCls}>
            Upgrades, VIN, or Build-Slot Delivery Window Notes
          </span>
          <textarea
            rows={3}
            maxLength={2000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share VIN, aftermarket suspension/tire upgrades, winter storage history, or target Q1/Q2 build-slot delivery dates…"
            className={inputCls}
          />
        </label>

        {status === "error" && errorText && (
          <p className="text-xs text-red-800 bg-red-100 border border-red-400 rounded-sm px-4 py-3">
            {errorText}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="px-7 py-4 font-display font-bold text-xs sm:text-sm tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover disabled:opacity-60 text-chalk rounded-sm transition-colors cursor-pointer"
          >
            {status === "sending"
              ? "Submitting Listing…"
              : "Submit Founding Partner Listing →"}
          </button>
          <p className="font-mono text-xs text-ink-muted">
            Free during Stage 1 founding partner onboarding ·{" "}
            <Link href="/privacy" className="underline hover:text-ink">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
