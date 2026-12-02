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

  // Live Ah x Volts -> kWh mini-calculator
  const [calcAh, setCalcAh] = useState("320");
  const [calcVolts, setCalcVolts] = useState<NominalBatteryVolts>(12.8);
  const [batteryLabel, setBatteryLabel] = useState("");

  // Dimensions, water & winter
  const [roofHeightInches, setRoofHeightInches] = useState("");
  const [interiorHeight, setInteriorHeight] = useState("");
  const [waterAndToilet, setWaterAndToilet] = useState("");
  const [winterHeating, setWinterHeating] = useState("");

  // Contact & links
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
      <div className="bg-charcoal-800 border border-earth-600 rounded-2xl p-8 text-center">
        <p className="font-display font-black text-2xl text-sand-100 mb-2">
          Founding Listing Received
        </p>
        <p className="text-sand-300 text-sm leading-relaxed max-w-lg mx-auto">
          Thanks, {name.trim()}. Mark reviews every founding partner listing
          personally in {BUSINESS.address.display}, verifies the 6-spec sheet,
          and will send your live{" "}
          <strong className="text-sand-100">/for-sale</strong> link +{" "}
          <strong className="text-sand-100">
            1200×1200 Facebook Spec Card PNG
          </strong>{" "}
          to <strong className="text-sand-100">{email.trim()}</strong>.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-4 py-3 text-sand-100 text-sm placeholder:text-sand-500 focus:border-earth-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-charcoal-800 border border-charcoal-600 rounded-2xl p-6 md:p-8 space-y-6"
    >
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Seller / Partner Track *
          </span>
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Listing Mode *
          </span>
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

      {/* Row 2: Year, Make/Model, Price, Location */}
      <div className="grid grid-cols-1 sm:grid-cols-6 gap-5">
        <label className="sm:col-span-1 block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Year *
          </span>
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Make, Model &amp; Floor Plan / Slot Name *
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Asking / Base Build Price *
          </span>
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Chassis Platform *
          </span>
          <select
            value={chassis}
            onChange={(e) => setChassis(e.target.value)}
            className={inputCls}
          >
            <option>Mercedes-Benz Sprinter</option>
            <option>Ford Transit</option>
            <option>Ram ProMaster</option>
            <option>Other / Multi-Platform Slot</option>
          </select>
        </label>

        <label className="block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Drivetrain *
          </span>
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Location (City, State) *
          </span>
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

      {/* Live Ah x Volts -> kWh Mini-Calculator */}
      <div className="bg-charcoal-950 border border-earth-700/60 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400">
              Built-In Battery Normalizer (Ah &times; Volts &rarr; kWh)
            </p>
            <p className="text-xs text-sand-400">
              Spec sheet lists amp-hours instead of kWh? Convert it in one click
              so buyers see usable off-grid A/C hours.
            </p>
          </div>
          {computedKwh !== null && (
            <button
              type="button"
              onClick={applyCalculatorToBatteryField}
              className="px-3.5 py-2 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors shrink-0"
            >
              Use {computedKwh} kWh Below &darr;
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center mb-4">
          <label className="sm:col-span-4 block">
            <span className="block text-[11px] text-sand-400 mb-1">
              Amp-Hours (Ah)
            </span>
            <input
              type="number"
              min="0"
              step="10"
              value={calcAh}
              onChange={(e) => setCalcAh(e.target.value)}
              className={inputCls}
            />
          </label>

          <label className="sm:col-span-5 block">
            <span className="block text-[11px] text-sand-400 mb-1">
              System Voltage
            </span>
            <select
              value={calcVolts}
              onChange={(e) =>
                setCalcVolts(Number(e.target.value) as NominalBatteryVolts)
              }
              className={inputCls}
            >
              {VOLT_CHOICES.map((v) => (
                <option key={v.value} value={v.value}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>

          <div className="sm:col-span-3 bg-charcoal-900 border border-charcoal-700 rounded-lg px-3.5 py-2.5">
            <span className="block text-[10px] font-display font-bold tracking-wider uppercase text-sand-400">
              Normalized Energy
            </span>
            <span className="block font-display font-black text-lg text-earth-300">
              {computedKwh !== null ? `${computedKwh} kWh` : "—"}
            </span>
            <span className="block text-[11px] text-sand-400">
              {estimateOffGridAcHours(computedKwh)}
            </span>
          </div>
        </div>

        <label className="block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-1.5">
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
            className={inputCls}
          />
        </label>
      </div>

      {/* Dimensions, Water, Winter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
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
            <span className="block text-xs text-earth-300 mt-1.5">
              Auto-classified garage fit: <strong>{computedGarageFit}</strong>
            </span>
          )}
        </label>

        <label className="block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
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

      {/* Photo Folder / Existing Dealer URL */}
      <label className="block">
        <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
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

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <label className="block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Your Name *
          </span>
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Work or Direct Email *
          </span>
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Phone (Optional)
          </span>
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
        <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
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
        <p className="text-xs text-red-300 bg-red-950/40 border border-red-800/60 rounded px-4 py-3">
          {errorText}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="px-7 py-3.5 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 disabled:opacity-60 text-sand-100 rounded-lg transition-colors"
        >
          {status === "sending"
            ? "Submitting Listing…"
            : "Submit Founding Partner Listing →"}
        </button>
        <p className="text-xs text-sand-400">
          Free during Stage 1 founding partner onboarding ·{" "}
          <Link href="/privacy" className="underline hover:text-sand-200">
            Privacy Policy
          </Link>
        </p>
      </div>
    </form>
  );
}
