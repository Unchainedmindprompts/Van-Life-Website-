import Image from "next/image";
import { getFactAttr } from "@/lib/fact-ledgers";
import { getVehicleWing, vans, type VanModel } from "@/lib/vans";

export type BlueprintSilhouette =
  | "promaster-159"
  | "promaster-poptop"
  | "sprinter-144-awd"
  | "sprinter-170-ext-awd"
  | "transit-awd"
  | "crossover-cutaway-awd"
  | "expedition-truck-4x4";

export interface VanVisualSpec {
  kind: "photo" | "blueprint";
  photoSrc?: string;
  secondaryPhotoSrc?: string;
  photoAlt?: string;
  photoFit?: "cover" | "contain";
  photoCredit?: string;
  caption: string;
  silhouette: BlueprintSilhouette;
  lengthLabel: string;
  roofLabel: string;
  driveBadge: string;
  driveMode: "FWD" | "AWD" | "RWD_AWD";
  chassisCallout: string;
  garageRefFeet: 10 | 12 | 14;
}

interface VanVisualOverride {
  kind?: "photo" | "blueprint";
  photoSrc?: string;
  secondaryPhotoSrc?: string;
  photoAlt?: string;
  photoFit?: "cover" | "contain";
  photoCredit?: string;
  caption: string;
  roofLabel: string;
  silhouette?: BlueprintSilhouette;
  lengthLabel?: string;
  driveBadge?: string;
  driveMode?: "FWD" | "AWD" | "RWD_AWD";
  chassisCallout?: string;
  garageRefFeet?: 10 | 12 | 14;
}

function inferSilhouette(van: VanModel): BlueprintSilhouette {
  const wing = getVehicleWing(van);
  if (wing === "super-c-4x4") return "expedition-truck-4x4";
  if (wing === "awd-class-c") return "crossover-cutaway-awd";
  const c = van.chassis.toLowerCase();
  if (c.includes("promaster")) {
    return van.id === "winnebago-solis" ? "promaster-poptop" : "promaster-159";
  }
  if (c.includes("transit")) return "transit-awd";
  if (c.includes("170")) return "sprinter-170-ext-awd";
  return "sprinter-144-awd";
}

function inferDriveMode(drive: string): "FWD" | "AWD" | "RWD_AWD" {
  if (drive.toUpperCase().includes("RWD")) return "RWD_AWD";
  if (drive.toUpperCase() === "FWD") return "FWD";
  return "AWD";
}

function inferDriveBadge(van: VanModel): string {
  if (van.drive.toUpperCase().includes("RWD")) return "RWD / AWD";
  if (getFactAttr(van.id, "transferCase")) return "4x4 LOW";
  return van.drive;
}

function inferGarageRefFeet(
  van: VanModel,
  silhouette: BlueprintSilhouette
): 10 | 12 | 14 {
  if (silhouette.startsWith("promaster")) return 10;
  const c = van.chassis.toLowerCase();
  if (
    silhouette === "expedition-truck-4x4" &&
    (c.includes("f-550") || c.includes("5500"))
  ) {
    return 14;
  }
  return 12;
}

function normalizeLedgerLength(slug: string): string | undefined {
  const attr = getFactAttr(slug, "exteriorLength");
  if (!attr || attr.status === "not-published") return undefined;
  const raw = String(attr.value).trim();
  const base = raw.replace(/\s*\([^)]*\)/g, "").trim();
  if (/^\d+$/.test(base)) return `${base}' 0"`;
  if (/^\d+'$/.test(base)) return `${base} 0"`;
  const ftInWords = base.match(/^(\d+)\s*ft\s+(\d+)\s*in$/i);
  if (ftInWords) return `${ftInWords[1]}' ${ftInWords[2]}"`;
  const ftOnly = base.match(/^(\d+)\s*ft$/i);
  if (ftOnly) return `${ftOnly[1]}' 0"`;
  return base.replace(/(\d+)'-(\d+")/, "$1' $2").replace(/(\d+)'(\d+")/, "$1' $2");
}

function shortenChassisCallout(chassis: string): string {
  return chassis.replace(/^(?:Mercedes-Benz|Ford|Ram)\s+/i, "");
}

const VAN_VISUAL_OVERRIDES: Record<string, VanVisualOverride> = {
  "thor-tellaro": {
    roofLabel: "9' 6\" High Roof + A/C",
    caption:
      "Scale elevation · Ram ProMaster 3500 XT 159\" High Roof (20' 11\" L × 9' 6\" H)",
  },
  "thor-sequence": {
    roofLabel: "9' 6\" High Roof + A/C",
    caption:
      "Scale elevation · Ram ProMaster 3500 159\" High Roof (20' 11\" L × 9' 6\" H)",
  },
  "coachmen-nova": {
    roofLabel: "9' 4\" High Roof",
    caption:
      "Scale elevation · Ram ProMaster 3500 159\" High Roof (20' 11\" L × 9' 4\" H)",
  },
  "winnebago-travato": {
    roofLabel: "9' 4\" High Roof",
    caption:
      "Scale elevation · Ram ProMaster 3500 159\" High Roof (21' 0\" L × 9' 4\" H)",
  },
  "winnebago-solis": {
    lengthLabel: "19' 9\" – 21' 0\"",
    roofLabel: "9' 0\"–9' 5\" Pop-Top",
    chassisCallout: "ProMaster 2500/3500 · High Roof + Pop-Top",
    caption:
      "Scale elevation · Ram ProMaster 2500/3500 159\" High Roof w/ fiberglass pop-top (9' 0\"–9' 5\" H)",
  },
  "winnebago-revel": {
    kind: "photo",
    photoSrc: "/images/models/winnebago-revel.jpg",
    photoAlt:
      "Winnebago Revel Mercedes-Benz Sprinter 2500 144 AWD camper van driving on a backcountry dirt trail with roof light bar illuminated",
    photoFit: "cover",
    photoCredit: "Winnebago Industries",
    roofLabel: "10' 0\" High Roof + Rack",
    caption:
      "Winnebago Revel · Mercedes-Benz Sprinter 2500 144\" High Roof AWD (19' 7\" L × 10' 0\" H · Photo: Winnebago Industries)",
  },
  "storyteller-overland-mode": {
    kind: "photo",
    photoSrc: "/hero-storyteller-profile.jpg",
    secondaryPhotoSrc: "/hero-storyteller-mode.jpg",
    photoAlt:
      "Storyteller Overland Classic MODE OG Mercedes-Benz Sprinter 2500 AWD camper van crossing a shallow forest creek",
    photoFit: "cover",
    photoCredit: "Storyteller Overland",
    roofLabel: "10' 0\" H · 10.5\" Clr",
    caption:
      "Storyteller Overland Classic MODE OG · Sprinter 2500 144\" High Roof AWD (Photo: Storyteller Overland)",
  },
  "remote-vans-t45": {
    kind: "photo",
    photoSrc: "/images/models/remote-vans-t45.webp",
    photoAlt:
      "Remote Vans T-45 Series Mercedes-Benz Sprinter 2500 144 AWD camper van side profile with teal T-45 graphics, side ladder, and all-terrain tires",
    photoFit: "contain",
    photoCredit: "Remote Vans",
    roofLabel: "High Roof · 8.4 kWh",
    caption:
      "Remote Vans T-45 Series · Sprinter 2500 144\" High Roof AWD w/ 8.4 kWh 51V Lithionics (Photo: Remote Vans)",
  },
  "remote-vans-oasis": {
    kind: "photo",
    photoSrc: "/images/models/remote-vans-oasis.webp",
    photoAlt:
      "Remote Vans Oasis Series Mercedes-Benz Sprinter 2500 144 AWD camper van side profile with blue Oasis graphics, side ladder, and rear spare tire carrier",
    photoFit: "contain",
    photoCredit: "Remote Vans",
    roofLabel: "High Roof · 16.8 kWh",
    caption:
      "Remote Vans Oasis Series · Sprinter 2500 144\" High Roof AWD w/ 16.8 kWh 51V & Van Compass 4.3 (Photo: Remote Vans)",
  },
  "remote-vans-aegis": {
    kind: "photo",
    photoSrc: "/images/remote-vans-aegis-hero.jpg",
    photoAlt:
      "Remote Vans Aegis Series Mercedes-Benz Sprinter 2500 144 AWD camper van with front bumper, roof rack, side ladder, and all-terrain tires",
    photoFit: "cover",
    photoCredit: "Remote Vans",
    roofLabel: "High Roof · 16.8 kWh",
    caption:
      "Remote Vans Aegis Series · Sprinter 2500 144\" High Roof AWD w/ Van Compass 4.3 (Photo: Remote Vans)",
  },
  "remote-vans-friday": {
    kind: "photo",
    photoSrc: "/images/models/remote-vans-friday.jpg",
    photoAlt:
      "Tan Remote Vans Friday Series Mercedes-Benz Sprinter 2500 144 AWD camper van with orange Friday graphics, 17-inch Codsworth wheels, and awning",
    photoFit: "cover",
    photoCredit: "Remote Vans",
    roofLabel: "High Roof · 16.8 kWh",
    caption:
      "Remote Vans Friday Series · Sprinter 2500 144\" High Roof AWD w/ 16.8 kWh 51V & Starlink Mini (Photo: Remote Vans)",
  },
  "coachmen-galleria": {
    roofLabel: "9' 6\" High Roof",
    chassisCallout: "Sprinter 3500 EXT · 170\" High Roof",
    caption:
      "Scale elevation · Mercedes-Benz Sprinter 3500 EXT 170\" High Roof (24' 3\" L × 9' 6\" H)",
  },
  "grech-terreno": {
    roofLabel: "10' 1\" High Roof AWD",
    chassisCallout: "Sprinter 3500XD · 170\" Non-Ext AWD",
    caption:
      "Scale elevation · Mercedes-Benz Sprinter 3500XD 170\" Non-Ext High Roof AWD (22' 10\" L × 10' 1\" H)",
  },
  "airstream-interstate-24glx": {
    roofLabel: "9' 9\" High Roof",
    chassisCallout: "Sprinter 3500 EXT · 170\" High Roof AWD",
    caption:
      "Scale elevation · Mercedes-Benz Sprinter 3500 EXT 170\" High Roof AWD (24' 9\" L × 9' 9\" H)",
  },
  "thor-palladium": {
    roofLabel: "10' 4\" High Roof · 6' 7\" Int.",
    caption:
      "Scale elevation · Ford Transit 350 148\" High Roof AWD (19' 8\" L × 10' 4\" H)",
  },
  "pleasure-way-ontour-22": {
    roofLabel: "10' 0\" High Roof · 5-Yr Warranty",
    chassisCallout: "Transit 350HD DRW · 148\" EXT High Roof AWD",
    caption:
      "Scale elevation · Ford Transit 350HD 148\" EXT DRW High Roof AWD (21' 10\" L × 10' 0\" H)",
  },
  "grand-design-lineage-vt": {
    roofLabel: "9' 11\"–10' 2\" · 8.4 kWh 51V",
    caption:
      "Scale elevation · Ford Transit 350HD 148\" High Roof AWD w/ Optional Pop-Top (20' 11\" L)",
  },
  "entegra-expanse": {
    roofLabel: "10' 0\" High Roof · 6' 6\" Int.",
    caption:
      "Scale elevation · Ford Transit 350HD 148\" EXT High Roof AWD (22' 0\" L × 10' 0\" H)",
  },
  "coachmen-beyond": {
    roofLabel: "9' 11\" High Roof · DRW",
    chassisCallout: "Transit 350HD DRW · 148\" EXT High Roof AWD",
    caption:
      "Scale elevation · Ford Transit 350HD 148\" EXT DRW High Roof AWD (22' 2\" L × 9' 11\" H)",
  },
  "winnebago-ekko-22a": {
    kind: "photo",
    photoSrc: "/images/models/winnebago-ekko-22a.jpg",
    photoAlt:
      "Winnebago EKKO 22A Ford Transit AWD dually composite crossover motorhome parked among Joshua Tree desert rocks",
    photoFit: "cover",
    photoCredit: "Winnebago Industries",
    roofLabel: "10' 6\" H · 86.5\" W",
    chassisCallout: "Transit AWD Cutaway · Composite Crossover",
    caption:
      "Winnebago EKKO 22A · Ford Transit AWD Composite Crossover (23' 0\" L × 10' 6\" H · 86.5\" W · Photo: Winnebago Industries)",
  },
  "winnebago-ekko-23b": {
    kind: "photo",
    photoSrc: "/images/models/winnebago-ekko-23b.jpg",
    photoAlt:
      "Winnebago EKKO 23B Mercedes-Benz Sprinter 3500 AWD composite crossover motorhome parked at a canyon lake overlook",
    photoFit: "cover",
    photoCredit: "Winnebago Industries",
    roofLabel: "10' 11\" H · 86.5\" W",
    chassisCallout: "Sprinter 3500 AWD Cutaway · Composite Crossover",
    caption:
      "Winnebago EKKO 23B · Sprinter 3500 AWD Composite Crossover (24' 6\" L × 10' 11\" H · 86.5\" W · Photo: Winnebago Industries)",
  },
  aeonrv: {
    kind: "photo",
    photoSrc: "/images/aeonrv-hero.jpg",
    photoAlt:
      "Grey AEONrv Ford Transit AWD 1-Ton SRW all-electric R-15 composite crossover parked among mountain pine trees at sunset",
    photoFit: "cover",
    photoCredit: "AEONrv",
    roofLabel: "~10' 0\" H · 84\" W · R-15",
    chassisCallout: "Transit AWD 1-Ton SRW · R-15 Composite Cabin",
    caption:
      "AEONrv · Ford Transit AWD 1-Ton SRW Composite Crossover w/ Van Compass 2\" Lift (22' 0\" L × 84\" W · Photo: AEONrv)",
  },
  "aeonrv-ext": {
    kind: "photo",
    photoSrc: "/images/aeonrv-ext-hero.jpg",
    photoAlt:
      "Tan AEONrv EXT Ford Transit AWD 1-Ton DRW extended 23 ft 6 in all-electric R-15 composite crossover parked in desert hills",
    photoFit: "cover",
    photoCredit: "AEONrv",
    roofLabel: "~10' 0\" H · 86\" W · R-15",
    chassisCallout: "Transit AWD 1-Ton DRW · 70 Gal · 10.24 kWh",
    caption:
      "AEONrv EXT · Ford Transit AWD 1-Ton DRW Composite Crossover w/ 2\" Lift, 70 Gal Water & 1,200W Solar (23' 6\" L × 86\" W · Photo: AEONrv)",
  },
  "tiffin-open-trail-25ao": {
    kind: "photo",
    photoSrc: "/images/models/tiffin-open-trail-25ao.webp",
    photoAlt:
      "Tiffin Open Trail 25 AO Mercedes-Benz Sprinter 3500XD AWD compact Class C motorhome with front bumper and all-terrain tires",
    photoFit: "contain",
    photoCredit: "Tiffin Motorhomes",
    roofLabel: "11' 2\" H · 84\" W",
    chassisCallout: "Sprinter 3500XD AWD · 93 cu. ft. Basement",
    caption:
      "Tiffin Open Trail 25 AO · Sprinter 3500XD AWD Composite Coach (25' 6\" L × 11' 2\" H · 84\" W · Photo: Tiffin Motorhomes)",
  },
  "supertramp-paragon": {
    lengthLabel: "Ext. L Not Pub.",
    roofLabel: "7' 0\" Int. H · 35\" Tires",
    chassisCallout: "Ford F-350 4x4 Bed-Delete · Composite Truck",
    caption:
      "Scale elevation · Supertramp Paragon Ford F-350 4x4 Vacuum-Infused Composite Expedition Truck (Ext. dims not published)",
  },
  "supertramp-megatron": {
    lengthLabel: "Dim. Not Pub.",
    roofLabel: "41\" Tires · Prod. Hiatus",
    chassisCallout: "EOG Ford F-550 4x4 · LiquidSpring (Hiatus)",
    caption:
      "Scale elevation · Supertramp Megatron EOG Ford F-550 4x4 Expedition Truck (Production Hiatus — Dim. not published)",
  },
  "rossmonster-baja": {
    roofLabel: "9' 11\" Lowered · 85\" W",
    chassisCallout: "Ford F-350 4x4 · Hard-Sided Actuated Pop-Top",
    caption:
      "Scale elevation · Rossmönster Baja Trail Ford F-350 4x4 Hard-Sided Pop-Top Truck (23' 6\" L × 9' 11\" Lowered · 85\" W)",
  },
  "storyteller-gxv-hilt": {
    kind: "photo",
    photoSrc: "/images/models/storyteller-gxv-hilt.jpg",
    photoAlt:
      "Storyteller Overland GXV HILT Ram 5500 4x4 carbon-Kevlar expedition truck driving down an off-road desert trail",
    photoFit: "cover",
    photoCredit: "Storyteller Overland",
    roofLabel: "12' 7\" H · 14-Ft Bay Door",
    chassisCallout: "Ram 5500 4x4 · Carbon/Kevlar Capsule",
    caption:
      "Storyteller Overland GXV HILT · Ram 5500 4x4 Expedition Truck (29' 0\" L × 12' 7\" H · 96\" W · Photo: Storyteller Overland)",
  },
  "entegra-condor-22t": {
    roofLabel: "11' 1\" H · 85\" W · VC Lift",
    chassisCallout: "Transit 350HD AWD · Factory Van Compass Lift",
    caption:
      "Scale elevation · Entegra Coach Condor 22T Ford Transit 350HD AWD Class C w/ Van Compass Lift (23' 5\" L × 11' 1\" H · 85\" W)",
  },
  "entegra-condor-23s": {
    kind: "photo",
    photoSrc: "/images/models/entegra-condor-23s.jpg",
    photoAlt:
      "Entegra Coach Condor 23S Mercedes-Benz Sprinter 3500 AWD diesel Class C motorhome in dark studio three-quarter view",
    photoFit: "cover",
    photoCredit: "Entegra Coach",
    roofLabel: "11' 3\" H · 85\" W",
    chassisCallout: "Sprinter 3500 AWD · Zero-Slide Class C",
    caption:
      "Entegra Coach Condor 23S · Sprinter 3500 AWD Diesel Class C (25' 2\" L × 11' 3\" H · 85\" W · Photo: Entegra Coach)",
  },
  "jayco-granite-ridge-22t": {
    roofLabel: "11' 1\" H · 85\" W · VC Lift",
    chassisCallout: "Transit 350HD AWD · JRide + Van Compass Lift",
    caption:
      "Scale elevation · Jayco Granite Ridge 22T Ford Transit 350HD AWD Class C (23' 5\" L × 11' 1\" H · 85\" W)",
  },
  "entegra-accolade-xt-29t": {
    kind: "photo",
    photoSrc: "/images/models/entegra-accolade-xt-29t.jpg",
    photoAlt:
      "Entegra Coach Accolade XT 29T Ford F-550 4x4 Super C diesel motorhome in dark studio three-quarter view",
    photoFit: "cover",
    photoCredit: "Entegra Coach",
    roofLabel: "12' 6\" H · 14-Ft Bay Door",
    chassisCallout: "Ford F-550 4x4 · 6.7L Power Stroke Super C",
    caption:
      "Entegra Coach Accolade XT 29T · Ford F-550 4x4 Super C w/ 2\" BDS Lift (29' 10\" L × 12' 6\" H · 101\" W · Photo: Entegra Coach)",
  },
  "jayco-seneca-xt-29t": {
    kind: "photo",
    photoSrc: "/images/models/jayco-seneca-xt-29t.png",
    photoAlt:
      "Jayco Seneca XT 29T Ford F-550 4x4 Super C diesel motorhome exterior three-quarter view",
    photoFit: "contain",
    photoCredit: "Jayco",
    roofLabel: "12' 6\" H · 14-Ft Bay Door",
    chassisCallout: "Ford F-550 4x4 · 6.7L Power Stroke Super C",
    caption:
      "Jayco Seneca XT 29T · Ford F-550 4x4 Super C w/ 2\" BDS Lift (29' 10\" L × 12' 6\" H · 101\" W · Photo: Jayco)",
  },
  "dynamax-isata-5-28ss-4x4": {
    roofLabel: "12' 4\" H · 14-Ft Bay Door",
    chassisCallout: "Ram 5500 4x4 · 6.7L Cummins Super C",
    caption:
      "Scale elevation · Dynamax Isata 5 28SS Ram 5500 4x4 Cummins Super C (31' 2\" L × 12' 4\" H · 96\" W)",
  },
  "rugged-mountain-denali-3s": {
    kind: "photo",
    photoSrc: "/images/models/rugged-mountain-denali-3s.jpg",
    photoAlt:
      "Rugged Mountain Denali 3S triple-slide four-season flatbed truck camper mounted on a red Class 5 Ram 5500 4x4 chassis",
    photoFit: "cover",
    photoCredit: "Rugged Mountain Custom RV",
    lengthLabel: "12' 7\" Box (~25' Rig)",
    roofLabel: "9' 6\" Box · 14-Ft Bay Door",
    chassisCallout: "Class 5+ 4x4 Flatbed · 3-Slide RVIA Camper",
    garageRefFeet: 14,
    caption:
      "Rugged Mountain Denali 3S / 3SC · Factory-Direct Triple-Slide Flatbed Camper on Class 5+ 4x4 (12' 7\" Floor · 96\" W · Photo: Rugged Mountain Custom RV)",
  },
  "winnebago-arka-20z": {
    kind: "photo",
    photoSrc: "/images/models/winnebago-arka-20z.jpg",
    photoAlt:
      "2027 Winnebago ARKA 20Z Ram 5500 4x4 torsion-free composite expedition motorhome with Buckstop super-single tires overlooking a red-rock canyon",
    photoFit: "cover",
    photoCredit: "Winnebago Industries",
    lengthLabel: "26' 7\"",
    roofLabel: "11' 9\" H · Clears 12-Ft Door",
    chassisCallout: "Ram 5500 4x4 · Torsion-Free Composite",
    garageRefFeet: 12,
    caption:
      "2027 Winnebago ARKA 20Z · Ram 5500 4x4 Torsion-Free Expedition Truck (26' 7\" L × 11' 9\" H · 96\" W · Photo: Winnebago Industries)",
  },
  "rugged-mountain-x12-x14": {
    kind: "photo",
    photoSrc: "/images/models/rugged-mountain-x12-x14.jpg",
    photoAlt:
      "Rugged Mountain X14 zero-slide four-season flatbed truck camper mounted on an Elevation Off Grid Ford F-550 4x4 chassis in winter snow",
    photoFit: "cover",
    photoCredit: "Rugged Mountain Custom RV",
    lengthLabel: "11' 9\" / 14' 0\" Floor",
    roofLabel: "8' 6\" Box · 14-Ft Bay Door",
    chassisCallout: "Class 5+ 4x4 Flatbed · Zero-Slide RVIA Camper",
    garageRefFeet: 14,
    caption:
      "Rugged Mountain X12 / X14 & Composite X12C / X14C · Zero-Slide Flatbed Camper on Class 5+ 4x4 (96\" W · Photo: Rugged Mountain Custom RV)",
  },
  "used-winnebago-boldt": {
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "~24' 0\"",
    roofLabel: "Pure3 58V · 12-ft Door",
    driveBadge: "RWD / 4x4",
    driveMode: "RWD_AWD",
    chassisCallout: "MB Sprinter 3500 EXT 170\" (2019–2023)",
    garageRefFeet: 12,
    caption:
      "Scale elevation · Discontinued 2019–2023 Winnebago Boldt 70KL / 70BL (170\" EXT)",
  },
  "custom-sportsmobile-sprinter-170": {
    kind: "photo",
    photoSrc:
      "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp",
    secondaryPhotoSrc: "/DSC_0795.jpeg",
    photoAlt:
      "24 ft 2 in Mercedes-Benz Sprinter 170 EXT Sportsmobile parked inside a 12-foot RV garage bay",
    photoFit: "cover",
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "24' 2\" (290\")",
    roofLabel: "12-ft RV Door Fit",
    driveBadge: "RWD / AWD",
    driveMode: "RWD_AWD",
    chassisCallout: "Sportsmobile Sprinter 170\" EXT",
    garageRefFeet: 12,
    caption:
      "Mercedes-Benz Sprinter 170 EXT Sportsmobile (24' 2\" overall length)",
  },
  "transit-awd": {
    silhouette: "transit-awd",
    lengthLabel: "22' 0\" Class",
    roofLabel: "81.5\" Int. Standing",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Ford Transit 148\" EXT AWD",
    garageRefFeet: 12,
    caption:
      "Scale elevation · High-Roof Ford Transit 148\" EXT Intelligent AWD",
  },
};

const VAN_BY_ID = new Map(vans.map((van) => [van.id, van]));

const VAN_VISUAL_MAP: Record<string, VanVisualSpec> = Object.fromEntries(
  Object.entries(VAN_VISUAL_OVERRIDES).map(([id, override]) => {
    const van = VAN_BY_ID.get(id);
    const silhouette =
      override.silhouette ?? (van ? inferSilhouette(van) : "sprinter-144-awd");
    const driveMode =
      override.driveMode ?? (van ? inferDriveMode(van.drive) : "AWD");
    const driveBadge =
      override.driveBadge ?? (van ? inferDriveBadge(van) : "AWD");
    const garageRefFeet =
      override.garageRefFeet ??
      (van ? inferGarageRefFeet(van, silhouette) : 12);
    const lengthLabel =
      override.lengthLabel ?? normalizeLedgerLength(id) ?? "Verify Spec";
    const chassisCallout =
      override.chassisCallout ??
      (van ? shortenChassisCallout(van.chassis) : "Verified Platform");

    return [
      id,
      {
        kind: override.kind ?? "blueprint",
        ...(override.photoSrc ? { photoSrc: override.photoSrc } : {}),
        ...(override.secondaryPhotoSrc
          ? { secondaryPhotoSrc: override.secondaryPhotoSrc }
          : {}),
        ...(override.photoAlt ? { photoAlt: override.photoAlt } : {}),
        ...(override.photoFit ? { photoFit: override.photoFit } : {}),
        ...(override.photoCredit ? { photoCredit: override.photoCredit } : {}),
        caption: override.caption,
        silhouette,
        lengthLabel,
        roofLabel: override.roofLabel,
        driveBadge,
        driveMode,
        chassisCallout,
        garageRefFeet,
      },
    ];
  })
);

export function resolveVanVisualSpec(
  modelId: string,
  fallbackChassis?: string
): VanVisualSpec {
  const direct = VAN_VISUAL_MAP[modelId];
  if (direct) return direct;

  const ch = (fallbackChassis ?? "").toLowerCase();
  let fallback = VAN_VISUAL_MAP["winnebago-revel"];
  if (ch.includes("5500") || ch.includes("f-350") || ch.includes("f-550")) {
    fallback = VAN_VISUAL_MAP["rossmonster-baja"];
  } else if (ch.includes("cutaway")) {
    fallback = VAN_VISUAL_MAP["winnebago-ekko-22a"];
  } else if (ch.includes("transit")) {
    fallback = VAN_VISUAL_MAP["transit-awd"];
  } else if (ch.includes("promaster")) {
    fallback = VAN_VISUAL_MAP["winnebago-travato"];
  } else if (ch.includes("170")) {
    fallback = VAN_VISUAL_MAP["coachmen-galleria"];
  }
  return {
    ...fallback,
    kind: "blueprint",
    photoSrc: undefined,
    secondaryPhotoSrc: undefined,
    photoCredit: undefined,
  };
}

export function VanBlueprintSvg({
  spec,
  compact = false,
}: {
  spec: VanVisualSpec;
  compact?: boolean;
}) {
  const blueprintSrc = `/images/blueprints/${spec.silhouette}-${spec.driveMode.toLowerCase()}-${spec.garageRefFeet}.svg`;
  return (
    <div className="relative w-full h-full select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={blueprintSrc}
        alt={`${spec.chassisCallout} architectural side-profile blueprint (${spec.lengthLabel}, ${spec.driveBadge})`}
        width={480}
        height={250}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover select-none"
      />
      {!compact && (
        <span className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded px-2.5 py-0.5 bg-[#121417]/95 border border-[#7a5930] font-sans text-[10px] font-bold tracking-wide text-[#faf6ef] whitespace-nowrap">
          {spec.lengthLabel}
        </span>
      )}
    </div>
  );
}

export default function VanVisualHeader({
  modelId,
  fallbackChassis,
  aspect = "16/10",
  preferSecondaryPhoto = false,
  compact = false,
  thumbnail = false,
  priority = false,
  showCaption = false,
  className = "",
}: {
  modelId: string;
  fallbackChassis?: string;
  aspect?: "16/9" | "16/10" | "21/9";
  preferSecondaryPhoto?: boolean;
  compact?: boolean;
  thumbnail?: boolean;
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
}) {
  const spec = resolveVanVisualSpec(modelId, fallbackChassis);
  const activePhotoSrc =
    preferSecondaryPhoto && spec.secondaryPhotoSrc
      ? spec.secondaryPhotoSrc
      : spec.photoSrc;

  const aspectCls =
    aspect === "16/9"
      ? "aspect-[16/9]"
      : aspect === "21/9"
        ? "aspect-[21/9]"
        : "aspect-[16/10]";

  const isAwd =
    spec.driveMode === "AWD" ||
    spec.driveBadge.toUpperCase().includes("AWD") ||
    spec.driveBadge.toUpperCase().includes("4X4");

  return (
    <div className={className}>
      <div
        className={`relative w-full ${aspectCls} overflow-hidden bg-[#17181a] select-none`}
      >
        {spec.kind === "photo" && activePhotoSrc ? (
          <>
            <Image
              src={activePhotoSrc}
              alt={spec.photoAlt ?? spec.caption}
              fill
              priority={priority}
              sizes={
                thumbnail
                  ? "140px"
                  : compact
                    ? "(max-width: 768px) 100vw, 400px"
                    : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
              }
              className={
                spec.photoFit === "contain"
                  ? "object-contain p-2 bg-[#211d18] transition-transform duration-500 group-hover:scale-[1.02]"
                  : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              }
            />
            {!thumbnail && (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-basalt-deep/65 to-transparent"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-basalt-deep/75 to-transparent"
                />
              </>
            )}
          </>
        ) : (
          <VanBlueprintSvg spec={spec} compact={compact || thumbnail} />
        )}

        {!thumbnail && (
          <>
            {/* Top-Left Chassis / Profile Pill */}
            <div
              className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded bg-basalt-deep/85 backdrop-blur-xs border border-white/20 max-w-[calc(100%-6.2rem)] ${
                compact ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]"
              } font-display font-bold tracking-wider uppercase text-chalk`}
            >
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                  spec.kind === "photo" ? "bg-champagne" : "bg-chalk/55"
                }`}
              />
              <span className="truncate">
                {compact
                  ? spec.kind === "photo"
                    ? "Verified Photo"
                    : "Scale Profile"
                  : spec.chassisCallout}
              </span>
            </div>

            {/* Top-Right Drivetrain Pill */}
            <div
              className={`absolute top-2.5 right-2.5 rounded font-display font-bold tracking-widest uppercase border backdrop-blur-xs ${
                compact ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]"
              } ${
                isAwd
                  ? "bg-alpine/30 border-alpine-bright/55 text-alpine-bright"
                  : "bg-basalt-deep/85 border-white/25 text-chalk"
              }`}
            >
              {spec.driveBadge}
            </div>

            {/* Bottom Overlay Pills on Photo Mode */}
            {spec.kind === "photo" && (
              <>
                {spec.photoCredit && !showCaption && (
                  <span className="pointer-events-none absolute bottom-9 right-2.5 rounded bg-basalt-deep/80 border border-white/15 px-1.5 py-0.5 font-mono text-[9px] tracking-wide text-chalk/85">
                    Photo: {spec.photoCredit}
                  </span>
                )}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="rounded bg-basalt-deep/85 border border-white/20 px-2 py-0.5 font-display text-[10px] font-bold tracking-wider text-chalk">
                    Length: {spec.lengthLabel}
                  </span>
                  <span className="rounded bg-basalt-deep/85 border border-champagne/45 px-2 py-0.5 font-display text-[10px] font-bold tracking-wider text-champagne">
                    {spec.roofLabel}
                  </span>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {showCaption && (
        <p className="text-xs text-chalk/65 mt-2 px-0.5">{spec.caption}</p>
      )}
    </div>
  );
}
