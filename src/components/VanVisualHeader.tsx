import Image from "next/image";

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
  caption: string;
  silhouette: BlueprintSilhouette;
  lengthLabel: string;
  roofLabel: string;
  driveBadge: string;
  driveMode: "FWD" | "AWD" | "RWD_AWD";
  chassisCallout: string;
  garageRefFeet: 10 | 12 | 14;
}

const VAN_VISUAL_MAP: Record<string, VanVisualSpec> = {
  "thor-tellaro": {
    kind: "blueprint",
    silhouette: "promaster-159",
    lengthLabel: "20' 11\"",
    roofLabel: "9' 6\" High Roof + A/C",
    driveBadge: "FWD",
    driveMode: "FWD",
    chassisCallout: "ProMaster 3500 XT · 159\" High Roof",
    garageRefFeet: 10,
    caption: "Scale elevation · Ram ProMaster 3500 XT 159\" High Roof (20' 11\" L × 9' 6\" H)",
  },
  "thor-sequence": {
    kind: "blueprint",
    silhouette: "promaster-159",
    lengthLabel: "20' 11\"",
    roofLabel: "9' 6\" High Roof + A/C",
    driveBadge: "FWD",
    driveMode: "FWD",
    chassisCallout: "ProMaster 3500 · 159\" High Roof",
    garageRefFeet: 10,
    caption: "Scale elevation · Ram ProMaster 3500 159\" High Roof (20' 11\" L × 9' 6\" H)",
  },
  "coachmen-nova": {
    kind: "blueprint",
    silhouette: "promaster-159",
    lengthLabel: "20' 11\"",
    roofLabel: "9' 4\" High Roof",
    driveBadge: "FWD",
    driveMode: "FWD",
    chassisCallout: "ProMaster 3500 · 159\" High Roof",
    garageRefFeet: 10,
    caption: "Scale elevation · Ram ProMaster 3500 159\" High Roof (20' 11\" L × 9' 4\" H)",
  },
  "winnebago-travato": {
    kind: "blueprint",
    silhouette: "promaster-159",
    lengthLabel: "21' 0\"",
    roofLabel: "9' 4\" High Roof",
    driveBadge: "FWD",
    driveMode: "FWD",
    chassisCallout: "ProMaster 3500 · 159\" High Roof",
    garageRefFeet: 10,
    caption: "Scale elevation · Ram ProMaster 3500 159\" High Roof (21' 0\" L × 9' 4\" H)",
  },
  "winnebago-solis": {
    kind: "blueprint",
    silhouette: "promaster-poptop",
    lengthLabel: "19' 9\" – 21' 0\"",
    roofLabel: "9' 0\"–9' 5\" Pop-Top",
    driveBadge: "FWD",
    driveMode: "FWD",
    chassisCallout: "ProMaster 2500/3500 · High Roof + Pop-Top",
    garageRefFeet: 10,
    caption: "Scale elevation · Ram ProMaster 2500/3500 159\" High Roof w/ fiberglass pop-top (9' 0\"–9' 5\" H)",
  },
  "winnebago-revel": {
    kind: "blueprint",
    silhouette: "sprinter-144-awd",
    lengthLabel: "19' 7\"",
    roofLabel: "10' 0\" High Roof + Rack",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 2500 · 144\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Mercedes-Benz Sprinter 2500 144\" High Roof AWD (19' 7\" L × 10' 0\" H)",
  },
  "storyteller-overland-mode": {
    kind: "photo",
    photoSrc: "/hero-storyteller-profile.jpg",
    secondaryPhotoSrc: "/hero-storyteller-mode.jpg",
    photoAlt:
      "Storyteller Overland Classic MODE OG Mercedes-Benz Sprinter 2500 AWD camper van crossing a shallow forest creek",
    photoFit: "cover",
    silhouette: "sprinter-144-awd",
    lengthLabel: "20' 0\"",
    roofLabel: "10' 0\" H · 10.5\" Clr",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 2500 · 144\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Storyteller Overland Classic MODE OG · Sprinter 2500 144\" High Roof AWD (Photo: Storyteller Overland)",
  },
  "remote-vans-t45": {
    kind: "blueprint",
    silhouette: "sprinter-144-awd",
    lengthLabel: "20' 0\"",
    roofLabel: "High Roof · 8.4 kWh",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 2500 · 144\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Remote Vans T-45 Series ($174,900 Direct · Sprinter 2500 144\" High Roof AWD)",
  },
  "remote-vans-oasis": {
    kind: "blueprint",
    silhouette: "sprinter-144-awd",
    lengthLabel: "20' 0\"",
    roofLabel: "High Roof · 16.8 kWh",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 2500 · 144\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Remote Vans Oasis Series ($224,900 Direct · Sprinter 2500 144\" High Roof AWD)",
  },
  "remote-vans-aegis": {
    kind: "photo",
    photoSrc: "/images/remote-vans-aegis-hero.jpg",
    photoAlt:
      "Remote Vans Aegis Series Mercedes-Benz Sprinter 2500 144 AWD camper van with front bumper, roof rack, side ladder, and all-terrain tires",
    photoFit: "cover",
    silhouette: "sprinter-144-awd",
    lengthLabel: "21.5 ft",
    roofLabel: "High Roof · 16.8 kWh",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 2500 · 144\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Remote Vans Aegis Series · Sprinter 2500 144\" High Roof AWD w/ Van Compass 4.3 (Photo: Remote Vans)",
  },
  "remote-vans-friday": {
    kind: "blueprint",
    silhouette: "sprinter-144-awd",
    lengthLabel: "20.8 ft",
    roofLabel: "High Roof · 16.8 kWh",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 2500 · 144\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Remote Vans Friday Series ($194,900 Direct · Sprinter 2500 144\" High Roof AWD)",
  },
  "coachmen-galleria": {
    kind: "blueprint",
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "24' 3\"",
    roofLabel: "9' 6\" High Roof",
    driveBadge: "RWD / AWD",
    driveMode: "RWD_AWD",
    chassisCallout: "Sprinter 3500 EXT · 170\" High Roof",
    garageRefFeet: 12,
    caption: "Scale elevation · Mercedes-Benz Sprinter 3500 EXT 170\" High Roof (24' 3\" L × 9' 6\" H)",
  },
  "grech-terreno": {
    kind: "blueprint",
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "22' 10\"",
    roofLabel: "10' 1\" High Roof AWD",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 3500XD · 170\" Non-Ext AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Mercedes-Benz Sprinter 3500XD 170\" Non-Ext High Roof AWD (22' 10\" L × 10' 1\" H)",
  },
  "airstream-interstate-24glx": {
    kind: "blueprint",
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "24' 9\"",
    roofLabel: "9' 9\" High Roof",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 3500 EXT · 170\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Mercedes-Benz Sprinter 3500 EXT 170\" High Roof AWD (24' 9\" L × 9' 9\" H)",
  },
  "thor-palladium": {
    kind: "blueprint",
    silhouette: "transit-awd",
    lengthLabel: "19' 8\"",
    roofLabel: "10' 4\" High Roof · 6' 7\" Int.",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350 · 148\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Ford Transit 350 148\" High Roof AWD (19' 8\" L × 10' 4\" H)",
  },
  "pleasure-way-ontour-22": {
    kind: "blueprint",
    silhouette: "transit-awd",
    lengthLabel: "21' 10\"",
    roofLabel: "10' 0\" High Roof · 5-Yr Warranty",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350HD DRW · 148\" EXT High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Ford Transit 350HD 148\" EXT DRW High Roof AWD (21' 10\" L × 10' 0\" H)",
  },
  "grand-design-lineage-vt": {
    kind: "blueprint",
    silhouette: "transit-awd",
    lengthLabel: "20' 11\"",
    roofLabel: "9' 11\"–10' 2\" · 8.4 kWh 51V",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350HD · 148\" High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Ford Transit 350HD 148\" High Roof AWD w/ Optional Pop-Top (20' 11\" L)",
  },
  "entegra-expanse": {
    kind: "blueprint",
    silhouette: "transit-awd",
    lengthLabel: "22' 0\"",
    roofLabel: "10' 0\" High Roof · 6' 6\" Int.",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350HD · 148\" EXT High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Ford Transit 350HD 148\" EXT High Roof AWD (22' 0\" L × 10' 0\" H)",
  },
  "coachmen-beyond": {
    kind: "blueprint",
    silhouette: "transit-awd",
    lengthLabel: "22' 2\"",
    roofLabel: "9' 11\" High Roof · DRW",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350HD DRW · 148\" EXT High Roof AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · Ford Transit 350HD 148\" EXT DRW High Roof AWD (22' 2\" L × 9' 11\" H)",
  },
  "winnebago-ekko-22a": {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "23' 0\"",
    roofLabel: "10' 6\" H · 86.5\" W",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit AWD Cutaway · Composite Crossover",
    garageRefFeet: 12,
    caption: "Scale elevation · Winnebago EKKO 22A Ford Transit AWD Composite Crossover (23' 0\" L × 10' 6\" H · 86.5\" W)",
  },
  "winnebago-ekko-23b": {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "24' 6\"",
    roofLabel: "10' 11\" H · 86.5\" W",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 3500 AWD Cutaway · Composite Crossover",
    garageRefFeet: 12,
    caption: "Scale elevation · Winnebago EKKO 23B Sprinter 3500 AWD Composite Crossover (24' 6\" L × 10' 11\" H · 86.5\" W)",
  },
  aeonrv: {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "22' 0\"",
    roofLabel: "~10' 0\" H · 84\" W · R-15",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350 AWD SRW · R-15 Composite Cabin",
    garageRefFeet: 12,
    caption: "Scale elevation · AEONrv Ford Transit 350 AWD SRW Composite Crossover w/ Van Compass 2\" Lift (22' 0\" L × 84\" W)",
  },
  "tiffin-open-trail-25ao": {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "25' 6\"",
    roofLabel: "11' 2\" H · 84\" W",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 3500XD AWD · 93 cu. ft. Basement",
    garageRefFeet: 12,
    caption: "Scale elevation · Tiffin Open Trail 25 AO Sprinter 3500XD AWD Composite Coach (25' 6\" L × 11' 2\" H · 84\" W)",
  },
  "supertramp-paragon": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "Ext. L Not Pub.",
    roofLabel: "7' 0\" Int. H · 35\" Tires",
    driveBadge: "4x4",
    driveMode: "AWD",
    chassisCallout: "Ford F-350 4x4 Bed-Delete · Composite Truck",
    garageRefFeet: 12,
    caption: "Scale elevation · Supertramp Paragon Ford F-350 4x4 Vacuum-Infused Composite Expedition Truck (Ext. dims not published)",
  },
  "supertramp-megatron": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "Dim. Not Pub.",
    roofLabel: "41\" Tires · Prod. Hiatus",
    driveBadge: "4x4",
    driveMode: "AWD",
    chassisCallout: "EOG Ford F-550 4x4 · LiquidSpring (Hiatus)",
    garageRefFeet: 14,
    caption: "Scale elevation · Supertramp Megatron EOG Ford F-550 4x4 Expedition Truck (Production Hiatus — Dim. not published)",
  },
  "rossmonster-baja": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "23' 6\"",
    roofLabel: "9' 11\" Lowered · 85\" W",
    driveBadge: "4x4",
    driveMode: "AWD",
    chassisCallout: "Ford F-350 4x4 · Hard-Sided Actuated Pop-Top",
    garageRefFeet: 12,
    caption: "Scale elevation · Rossmönster Baja Trail Ford F-350 4x4 Hard-Sided Pop-Top Truck (23' 6\" L × 9' 11\" Lowered · 85\" W)",
  },
  "storyteller-gxv-hilt": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "29' 0\"",
    roofLabel: "12' 7\" H · 14-Ft Bay Door",
    driveBadge: "4x4",
    driveMode: "AWD",
    chassisCallout: "Ram 5500 4x4 · Carbon/Kevlar Capsule",
    garageRefFeet: 14,
    caption: "Scale elevation · Storyteller Overland GXV HILT Ram 5500 4x4 Expedition Truck (29' 0\" L × 12' 7\" H · 96\" W)",
  },
  "entegra-condor-22t": {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "23' 5\"",
    roofLabel: "11' 1\" H · 85\" W · VC Lift",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350HD AWD · Factory Van Compass Lift",
    garageRefFeet: 12,
    caption: "Scale elevation · Entegra Coach Condor 22T Ford Transit 350HD AWD Class C w/ Van Compass Lift (23' 5\" L × 11' 1\" H · 85\" W)",
  },
  "entegra-condor-23s": {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "25' 2\"",
    roofLabel: "11' 3\" H · 85\" W",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Sprinter 3500 AWD · Zero-Slide Class C",
    garageRefFeet: 12,
    caption: "Scale elevation · Entegra Coach Condor 23S Sprinter 3500 AWD Diesel Class C (25' 2\" L × 11' 3\" H · 85\" W)",
  },
  "jayco-granite-ridge-22t": {
    kind: "blueprint",
    silhouette: "crossover-cutaway-awd",
    lengthLabel: "23' 5\"",
    roofLabel: "11' 1\" H · 85\" W · VC Lift",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Transit 350HD AWD · JRide + Van Compass Lift",
    garageRefFeet: 12,
    caption: "Scale elevation · Jayco Granite Ridge 22T Ford Transit 350HD AWD Class C (23' 5\" L × 11' 1\" H · 85\" W)",
  },
  "entegra-accolade-xt-29t": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "29' 10\"",
    roofLabel: "12' 6\" H · 14-Ft Bay Door",
    driveBadge: "4x4 LOW",
    driveMode: "AWD",
    chassisCallout: "Ford F-550 4x4 · 6.7L Power Stroke Super C",
    garageRefFeet: 14,
    caption: "Scale elevation · Entegra Coach Accolade XT 29T Ford F-550 4x4 Super C w/ 2\" BDS Lift (29' 10\" L × 12' 6\" H · 101\" W)",
  },
  "jayco-seneca-xt-29t": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "29' 10\"",
    roofLabel: "12' 6\" H · 14-Ft Bay Door",
    driveBadge: "4x4 LOW",
    driveMode: "AWD",
    chassisCallout: "Ford F-550 4x4 · 6.7L Power Stroke Super C",
    garageRefFeet: 14,
    caption: "Scale elevation · Jayco Seneca XT 29T Ford F-550 4x4 Super C w/ 2\" BDS Lift (29' 10\" L × 12' 6\" H · 101\" W)",
  },
  "dynamax-isata-5-28ss-4x4": {
    kind: "blueprint",
    silhouette: "expedition-truck-4x4",
    lengthLabel: "31' 2\"",
    roofLabel: "12' 4\" H · 14-Ft Bay Door",
    driveBadge: "4x4 LOW",
    driveMode: "AWD",
    chassisCallout: "Ram 5500 4x4 · 6.7L Cummins Super C",
    garageRefFeet: 14,
    caption: "Scale elevation · Dynamax Isata 5 28SS Ram 5500 4x4 Cummins Super C (31' 2\" L × 12' 4\" H · 96\" W)",
  },
  "used-winnebago-boldt": {
    kind: "blueprint",
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "~24' 0\"",
    roofLabel: "Pure3 58V · 12-ft Door",
    driveBadge: "RWD / 4x4",
    driveMode: "RWD_AWD",
    chassisCallout: "MB Sprinter 3500 EXT 170\" (2019–2023)",
    garageRefFeet: 12,
    caption: "Scale elevation · Discontinued 2019–2023 Winnebago Boldt 70KL / 70BL (170\" EXT)",
  },
  "custom-sportsmobile-sprinter-170": {
    kind: "photo",
    photoSrc:
      "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp",
    secondaryPhotoSrc: "/DSC_0795.jpeg",
    photoAlt:
      "Founder Mark Abplanalp's 24 ft 2 in 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile parked inside a 12-foot RV garage bay",
    photoFit: "cover",
    silhouette: "sprinter-170-ext-awd",
    lengthLabel: "24' 2\" (290\")",
    roofLabel: "12-ft RV Door Fit",
    driveBadge: "RWD / AWD",
    driveMode: "RWD_AWD",
    chassisCallout: "Sportsmobile Sprinter 170\" EXT",
    garageRefFeet: 12,
    caption: "Founder's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile (24' 2\" overall length)",
  },
  "transit-awd": {
    kind: "blueprint",
    silhouette: "transit-awd",
    lengthLabel: "22' 0\" Class",
    roofLabel: "81.5\" Int. Standing",
    driveBadge: "AWD",
    driveMode: "AWD",
    chassisCallout: "Ford Transit 148\" EXT AWD",
    garageRefFeet: 12,
    caption: "Scale elevation · High-Roof Ford Transit 148\" EXT Intelligent AWD",
  },
};

export function resolveVanVisualSpec(
  modelId: string,
  fallbackChassis?: string
): VanVisualSpec {
  const direct = VAN_VISUAL_MAP[modelId];
  if (direct) return direct;

  const ch = (fallbackChassis ?? "").toLowerCase();
  if (ch.includes("5500") || ch.includes("f-350") || ch.includes("f-550")) {
    return VAN_VISUAL_MAP["rossmonster-baja"];
  }
  if (ch.includes("cutaway")) return VAN_VISUAL_MAP["winnebago-ekko-22a"];
  if (ch.includes("transit")) return VAN_VISUAL_MAP["transit-awd"];
  if (ch.includes("promaster")) return VAN_VISUAL_MAP["winnebago-travato"];
  if (ch.includes("170")) return VAN_VISUAL_MAP["coachmen-galleria"];
  return VAN_VISUAL_MAP["winnebago-revel"];
}

export function VanBlueprintSvg({
  spec,
  compact = false,
}: {
  spec: VanVisualSpec;
  compact?: boolean;
}) {
  const frontDriven = spec.driveMode === "FWD" || spec.driveMode === "AWD";
  const rearDriven = spec.driveMode === "AWD" || spec.driveMode === "RWD_AWD";
  const optionalFrontAwd = spec.driveMode === "RWD_AWD";

  const isLong170 = spec.silhouette === "sprinter-170-ext-awd";
  const isCrossover = spec.silhouette === "crossover-cutaway-awd";
  const isTruck = spec.silhouette === "expedition-truck-4x4";
  const rearWheelX = isTruck ? 158 : isLong170 || isCrossover ? 156 : 168;
  const frontWheelX = isTruck
    ? 370
    : spec.silhouette.startsWith("promaster")
      ? 366
      : 362;
  const wheelY = isTruck ? 185 : spec.silhouette === "sprinter-144-awd" ? 189 : 192;
  const wheelR = isTruck ? 29 : spec.silhouette === "sprinter-144-awd" ? 24 : 22;

  const vanStartX = isLong170 || isCrossover || isTruck ? 74 : 104;
  const vanEndX = isTruck ? 420 : 414;

  const doorLineY =
    spec.garageRefFeet === 10 ? 52 : spec.garageRefFeet === 14 ? 24 : 34;
  const doorLineLabel =
    spec.garageRefFeet === 10
      ? "10-FT DOOR REF"
      : spec.garageRefFeet === 14
        ? "14-FT BAY DOOR REF"
        : "12-FT SHOP DOOR REF";

  return (
    <svg
      viewBox="0 0 480 250"
      role="img"
      aria-label={`${spec.chassisCallout} architectural side-profile blueprint (${spec.lengthLabel}, ${spec.driveBadge})`}
      className="w-full h-full select-none"
    >
      <defs>
        <linearGradient id={`bg-${spec.silhouette}-${spec.driveMode}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#121417" />
          <stop offset="55%" stopColor="#181b1f" />
          <stop offset="100%" stopColor="#211d17" />
        </linearGradient>
        <pattern
          id={`grid-${spec.silhouette}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#d9b888"
            strokeOpacity="0.08"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>

      {/* Drafting Canvas & Subtle CAD Grid */}
      <rect
        width="480"
        height="250"
        fill={`url(#bg-${spec.silhouette}-${spec.driveMode})`}
      />
      <rect width="480" height="250" fill={`url(#grid-${spec.silhouette})`} />

      {/* Dashed Garage Door Clearance Reference Line */}
      <line
        x1="28"
        y1={doorLineY}
        x2="452"
        y2={doorLineY}
        stroke="#c9a06a"
        strokeOpacity="0.42"
        strokeWidth="1"
        strokeDasharray="5 4"
      />
      {!compact && (
        <text
          x="450"
          y={doorLineY - 5}
          textAnchor="end"
          fill="#d9b888"
          fillOpacity="0.72"
          fontSize="8.5"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="1.2"
        >
          {doorLineLabel}
        </text>
      )}

      {/* Ground Datum Line */}
      <line
        x1="28"
        y1="215"
        x2="452"
        y2="215"
        stroke="#a8906a"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Active Driveline Spine */}
      {spec.driveMode === "AWD" && (
        <line
          x1={rearWheelX}
          y1={wheelY}
          x2={frontWheelX}
          y2={wheelY}
          stroke="#6a9e6c"
          strokeWidth="2.5"
          strokeDasharray="6 3"
          strokeOpacity="0.85"
        />
      )}
      {optionalFrontAwd && (
        <line
          x1={rearWheelX}
          y1={wheelY}
          x2={frontWheelX}
          y2={wheelY}
          stroke="#c9a06a"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeOpacity="0.6"
        />
      )}

      {/* ─── SILHOUETTE 1: Ram ProMaster 159" High Roof ─── */}
      {spec.silhouette === "promaster-159" && (
        <g>
          {/* Rooftop A/C Shroud + Awning Rail */}
          <path
            d="M158 76 Q182 65 214 66 L232 69 L232 76 Z"
            fill="#2b2b27"
            stroke="#d9b888"
            strokeWidth="1.3"
          />
          <rect
            x="138"
            y="79"
            width="174"
            height="4"
            rx="2"
            fill="#9a7040"
            fillOpacity="0.7"
          />
          {/* Body Shell */}
          <path
            d="M106 186 L106 86 Q106 76 118 76 L316 76 Q336 76 350 96 L380 132 L404 142 Q413 147 413 160 L413 184 Q413 190 404 190 L392 190 A26 26 0 0 0 340 190 L194 190 A26 26 0 0 0 142 190 L114 190 Q106 190 106 186 Z"
            fill="#1f2328"
            stroke="#f0e9d6"
            strokeWidth="1.8"
          />
          {/* Cab & Touring Windows + Sliding Door Track */}
          <path
            d="M324 92 L346 92 L373 129 L324 129 Z"
            fill="#111316"
            stroke="#ccb48a"
            strokeWidth="1.1"
          />
          <rect
            x="236"
            y="94"
            width="74"
            height="36"
            rx="4"
            fill="#111316"
            stroke="#ccb48a"
            strokeWidth="1.1"
          />
          <rect
            x="124"
            y="96"
            width="92"
            height="34"
            rx="4"
            fill="#111316"
            stroke="#ccb48a"
            strokeOpacity="0.8"
            strokeWidth="1"
          />
          <line
            x1="228"
            y1="82"
            x2="228"
            y2="184"
            stroke="#a8906a"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line
            x1="154"
            y1="142"
            x2="298"
            y2="142"
            stroke="#c9a06a"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* ─── SILHOUETTE 2: Ram ProMaster 159" w/ Pop-Top Sleeper ─── */}
      {spec.silhouette === "promaster-poptop" && (
        <g>
          {/* Sculpted Pop-Top Upper Berth Wedge */}
          <path
            d="M120 78 L128 56 L306 67 L320 78 Z"
            fill="#2b261e"
            stroke="#e8d0aa"
            strokeWidth="1.5"
          />
          <line
            x1="134"
            y1="66"
            x2="296"
            y2="73"
            stroke="#c9a06a"
            strokeDasharray="4 3"
            strokeWidth="1"
          />
          {/* Body Shell */}
          <path
            d="M108 186 L108 86 Q108 78 118 78 L318 78 Q337 78 351 97 L380 132 L404 142 Q413 147 413 160 L413 184 Q413 190 404 190 L392 190 A26 26 0 0 0 340 190 L194 190 A26 26 0 0 0 142 190 L115 190 Q108 190 108 186 Z"
            fill="#1f2328"
            stroke="#f0e9d6"
            strokeWidth="1.8"
          />
          <path
            d="M324 93 L346 93 L373 129 L324 129 Z"
            fill="#111316"
            stroke="#ccb48a"
            strokeWidth="1.1"
          />
          <rect
            x="236"
            y="95"
            width="74"
            height="35"
            rx="4"
            fill="#111316"
            stroke="#ccb48a"
            strokeWidth="1.1"
          />
          <rect
            x="130"
            y="98"
            width="82"
            height="32"
            rx="4"
            fill="#111316"
            stroke="#ccb48a"
            strokeOpacity="0.8"
            strokeWidth="1"
          />
        </g>
      )}

      {/* ─── SILHOUETTE 3: Mercedes-Benz Sprinter 144" AWD Overland ─── */}
      {spec.silhouette === "sprinter-144-awd" && (
        <g>
          {/* Overland Tubular Roof Rack + Low-Profile A/C + Solar */}
          <rect
            x="124"
            y="64"
            width="196"
            height="5"
            rx="2"
            fill="#2b2b27"
            stroke="#d9b888"
            strokeWidth="1.2"
          />
          <path
            d="M146 64 Q168 54 198 55 L212 64 Z"
            fill="#2b2b27"
            stroke="#c9a06a"
            strokeWidth="1.2"
          />
          {/* Higher Stance 144" Sprinter Body */}
          <path
            d="M110 180 L110 80 Q110 70 122 70 L316 70 Q334 70 350 92 L378 126 L406 135 Q414 140 414 154 L414 178 Q414 184 405 184 L390 184 A28 28 0 0 0 334 184 L196 184 A28 28 0 0 0 140 184 L118 184 Q110 184 110 180 Z"
            fill="#1e2422"
            stroke="#f0e9d6"
            strokeWidth="1.85"
          />
          {/* Cab Window, Sliding Window & Rear Sleeping Flare Capsule */}
          <path
            d="M322 87 L345 87 L371 124 L322 124 Z"
            fill="#101413"
            stroke="#ccb48a"
            strokeWidth="1.15"
          />
          <rect
            x="234"
            y="89"
            width="74"
            height="35"
            rx="4"
            fill="#101413"
            stroke="#ccb48a"
            strokeWidth="1.15"
          />
          {/* Signature Sprinter Rear Bedroom Side Flare + Side Ladder */}
          <rect
            x="124"
            y="92"
            width="78"
            height="28"
            rx="6"
            fill="#151918"
            stroke="#d9b888"
            strokeWidth="1.2"
          />
          <g stroke="#c9a06a" strokeWidth="1.2" strokeOpacity="0.8">
            <line x1="212" y1="70" x2="212" y2="178" />
            <line x1="220" y1="70" x2="220" y2="178" />
            <line x1="212" y1="92" x2="220" y2="92" />
            <line x1="212" y1="114" x2="220" y2="114" />
            <line x1="212" y1="136" x2="220" y2="136" />
            <line x1="212" y1="158" x2="220" y2="158" />
          </g>
          {/* Rocker Cladding */}
          <line
            x1="198"
            y1="175"
            x2="332"
            y2="175"
            stroke="#6a9e6c"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </g>
      )}

      {/* ─── SILHOUETTE 4: Extended Sprinter 3500XD 170" EXT Touring Coach ─── */}
      {spec.silhouette === "sprinter-170-ext-awd" && (
        <g>
          {/* Rooftop Touring A/C + Full-Length Patio Awning */}
          <path
            d="M144 68 Q170 57 204 58 L220 68 Z"
            fill="#2b2b27"
            stroke="#d9b888"
            strokeWidth="1.25"
          />
          <rect
            x="96"
            y="73"
            width="216"
            height="4.5"
            rx="2"
            fill="#b88a50"
            fillOpacity="0.75"
          />
          {/* Extended 24'+ Body Shell */}
          <path
            d="M74 185 L74 80 Q74 70 86 70 L318 70 Q336 70 352 92 L380 128 L406 137 Q414 142 414 156 L414 184 Q414 190 404 190 L388 190 A25 25 0 0 0 336 190 L182 190 A25 25 0 0 0 130 190 L82 190 Q74 190 74 185 Z"
            fill="#1d2024"
            stroke="#f0e9d6"
            strokeWidth="1.85"
          />
          {/* Panoramic Flush Touring Glass */}
          <path
            d="M324 88 L346 88 L373 126 L324 126 Z"
            fill="#0f1215"
            stroke="#ccb48a"
            strokeWidth="1.15"
          />
          <rect
            x="90"
            y="89"
            width="220"
            height="37"
            rx="4"
            fill="#0f1215"
            stroke="#d9b888"
            strokeWidth="1.15"
          />
          <line
            x1="164"
            y1="89"
            x2="164"
            y2="126"
            stroke="#3a3a35"
            strokeWidth="1.5"
          />
          <line
            x1="238"
            y1="89"
            x2="238"
            y2="126"
            stroke="#3a3a35"
            strokeWidth="1.5"
          />
          {/* Chrome / Brushed Lower Belt Trim */}
          <line
            x1="82"
            y1="168"
            x2="332"
            y2="168"
            stroke="#d9b888"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        </g>
      )}

      {/* ─── SILHOUETTE 5: Ford Transit 148" EXT High-Roof AWD ─── */}
      {spec.silhouette === "transit-awd" && (
        <g>
          {/* Tallest High-Roof Crown (81.5" Int.) + Roof Rack */}
          <rect
            x="120"
            y="59"
            width="192"
            height="4"
            rx="2"
            fill="#2b2b27"
            stroke="#d9b888"
            strokeWidth="1.1"
          />
          <path
            d="M98 185 L98 74 Q98 63 114 63 L312 63 Q334 63 352 90 L382 128 L407 138 Q414 143 414 157 L414 184 Q414 190 404 190 L388 190 A25 25 0 0 0 336 190 L192 190 A25 25 0 0 0 140 190 L106 190 Q98 190 98 185 Z"
            fill="#1d2226"
            stroke="#f0e9d6"
            strokeWidth="1.85"
          />
          {/* Distinctive Transit Angled Cab Window */}
          <path
            d="M320 84 L346 84 L375 126 L320 129 Z"
            fill="#101316"
            stroke="#ccb48a"
            strokeWidth="1.15"
          />
          <rect
            x="230"
            y="86"
            width="76"
            height="38"
            rx="4"
            fill="#101316"
            stroke="#ccb48a"
            strokeWidth="1.1"
          />
          <rect
            x="114"
            y="88"
            width="98"
            height="36"
            rx="4"
            fill="#101316"
            stroke="#ccb48a"
            strokeOpacity="0.85"
            strokeWidth="1"
          />
        </g>
      )}

      {/* ─── SILHOUETTE 6: AWD Composite Cutaway Crossover (EKKO / AEONrv / Open Trail) ─── */}
      {spec.silhouette === "crossover-cutaway-awd" && (
        <g>
          {/* Rooftop Solar Array & Low-Profile A/C */}
          <rect
            x="92"
            y="50"
            width="136"
            height="4"
            rx="1.5"
            fill="#2b2b27"
            stroke="#d9b888"
            strokeWidth="1.15"
          />
          <path
            d="M238 54 Q256 44 280 45 L292 54 Z"
            fill="#2b2b27"
            stroke="#c9a06a"
            strokeWidth="1.15"
          />
          {/* Square Composite Coach Box + Aerodynamic Cabover Nose + Cutaway Cab */}
          <path
            d="M74 185 L74 62 Q74 54 84 54 L306 54 Q326 54 344 78 L352 92 L380 128 L406 138 Q414 143 414 156 L414 184 Q414 190 404 190 L388 190 A26 26 0 0 0 336 190 L182 190 A26 26 0 0 0 130 190 L82 190 Q74 190 74 185 Z"
            fill="#1e2226"
            stroke="#f0e9d6"
            strokeWidth="1.85"
          />
          {/* Composite Box Seam Line */}
          <line
            x1="316"
            y1="56"
            x2="316"
            y2="188"
            stroke="#c9a06a"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Cutaway Cab Window */}
          <path
            d="M324 90 L347 90 L374 128 L324 128 Z"
            fill="#101316"
            stroke="#ccb48a"
            strokeWidth="1.15"
          />
          {/* Dual-Pane Acrylic Coach Windows */}
          <rect
            x="212"
            y="78"
            width="86"
            height="34"
            rx="4"
            fill="#101316"
            stroke="#d9b888"
            strokeWidth="1.15"
          />
          <rect
            x="92"
            y="78"
            width="92"
            height="32"
            rx="4"
            fill="#101316"
            stroke="#ccb48a"
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          {/* Heated Pass-Through Gear Garage Door & Basement Bays */}
          <rect
            x="84"
            y="122"
            width="52"
            height="56"
            rx="3"
            fill="#14181a"
            stroke="#6a9e6c"
            strokeWidth="1.35"
          />
          <rect
            x="194"
            y="148"
            width="106"
            height="30"
            rx="2.5"
            fill="#14181a"
            stroke="#a8906a"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        </g>
      )}

      {/* ─── SILHOUETTE 7: 4x4 Expedition Truck (F-350 / F-550 / Ram 5500) ─── */}
      {spec.silhouette === "expedition-truck-4x4" && (
        <g>
          {/* Rooftop Solar + Expedition Rack */}
          <rect
            x="84"
            y="42"
            width="176"
            height="4.5"
            rx="1.5"
            fill="#2b2b27"
            stroke="#d9b888"
            strokeWidth="1.2"
          />
          {/* Torsion-Free Composite Habitat + Cabover Berth */}
          <path
            d="M74 168 L74 54 Q74 47 82 47 L286 47 L330 68 L330 88 L278 88 L278 168 Z"
            fill="#1f2523"
            stroke="#f0e9d6"
            strokeWidth="1.85"
          />
          {/* Heavy-Duty Pickup Cab & Long Hood */}
          <path
            d="M282 174 L282 94 Q282 88 292 88 L334 88 L354 120 L408 126 Q418 128 418 142 L418 168 Q418 175 408 175 L402 175 A32 32 0 0 0 338 175 L282 175 Z"
            fill="#191d20"
            stroke="#f0e9d6"
            strokeWidth="1.85"
          />
          {/* Subframe Beam & Heavy Rear Departure Angle */}
          <line
            x1="74"
            y1="170"
            x2="336"
            y2="170"
            stroke="#6a9e6c"
            strokeWidth="2.4"
            strokeOpacity="0.8"
          />
          {/* Cab Window + Expedition Glass Windows */}
          <path
            d="M294 96 L330 96 L348 122 L294 122 Z"
            fill="#0f1215"
            stroke="#ccb48a"
            strokeWidth="1.15"
          />
          <rect
            x="92"
            y="70"
            width="74"
            height="34"
            rx="3"
            fill="#0f1215"
            stroke="#d9b888"
            strokeWidth="1.15"
          />
          <rect
            x="184"
            y="70"
            width="76"
            height="34"
            rx="3"
            fill="#0f1215"
            stroke="#d9b888"
            strokeWidth="1.15"
          />
          {/* Rear Gear Garage / Pass-Through Locker */}
          <rect
            x="84"
            y="116"
            width="48"
            height="46"
            rx="2.5"
            fill="#131716"
            stroke="#6a9e6c"
            strokeWidth="1.25"
          />
          {/* Front Steel Winch Bumper */}
          <rect
            x="408"
            y="156"
            width="13"
            height="17"
            rx="2"
            fill="#2b261e"
            stroke="#d9b888"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* ─── Wheels & Live Driven-Axle Illumination ─── */}
      {[
        {
          cx: rearWheelX,
          active: rearDriven,
          optional: false,
          dually: isLong170,
        },
        {
          cx: frontWheelX,
          active: frontDriven,
          optional: optionalFrontAwd,
          dually: false,
        },
      ].map((w, idx) => (
        <g key={idx}>
          <circle
            cx={w.cx}
            cy={wheelY}
            r={wheelR}
            fill="#0d0d0d"
            stroke={
              w.active ? "#6a9e6c" : w.optional ? "#c9a06a" : "#a8906a"
            }
            strokeWidth={w.active ? "2.4" : "1.5"}
            strokeDasharray={w.optional ? "4 2" : undefined}
          />
          <circle
            cx={w.cx}
            cy={wheelY}
            r={wheelR - 8}
            fill="#181a1c"
            stroke={w.active ? "#d9b888" : "#6b665c"}
            strokeWidth="1.3"
          />
          <circle
            cx={w.cx}
            cy={wheelY}
            r={w.dually ? 5 : 3.5}
            fill={w.active ? "#6a9e6c" : "#c9a06a"}
          />
        </g>
      ))}

      {/* ─── Bumper-to-Bumper Technical Dimension Callout ─── */}
      <g>
        <line
          x1={vanStartX}
          y1="224"
          x2={vanStartX}
          y2="236"
          stroke="#c9a06a"
          strokeWidth="1.1"
        />
        <line
          x1={vanEndX}
          y1="224"
          x2={vanEndX}
          y2="236"
          stroke="#c9a06a"
          strokeWidth="1.1"
        />
        <line
          x1={vanStartX + 4}
          y1="230"
          x2={vanEndX - 4}
          y2="230"
          stroke="#c9a06a"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <rect
          x={(vanStartX + vanEndX) / 2 - 48}
          y="221"
          width="96"
          height="18"
          rx="4"
          fill="#121417"
          stroke="#7a5930"
          strokeWidth="1"
        />
        <text
          x={(vanStartX + vanEndX) / 2}
          y="233"
          textAnchor="middle"
          fill="#faf6ef"
          fontSize="10"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="0.6"
        >
          {spec.lengthLabel}
        </text>
      </g>
    </svg>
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-charcoal-950/65 to-transparent"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-charcoal-950/75 to-transparent"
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
              className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded bg-charcoal-950/85 backdrop-blur-xs border border-charcoal-700/90 max-w-[calc(100%-6.2rem)] ${
                compact ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]"
              } font-display font-bold tracking-wider uppercase text-sand-200`}
            >
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                  spec.kind === "photo" ? "bg-earth-400" : "bg-sand-400"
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
                  ? "bg-forest-900/85 border-forest-600 text-forest-400"
                  : "bg-charcoal-950/85 border-charcoal-600 text-sand-200"
              }`}
            >
              {spec.driveBadge}
            </div>

            {/* Bottom Overlay Pills on Photo Mode */}
            {spec.kind === "photo" && (
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                <span className="rounded bg-charcoal-950/85 border border-charcoal-700 px-2 py-0.5 font-display text-[10px] font-bold tracking-wider text-sand-100">
                  Length: {spec.lengthLabel}
                </span>
                <span className="rounded bg-charcoal-950/85 border border-earth-700/80 px-2 py-0.5 font-display text-[10px] font-bold tracking-wider text-earth-300">
                  {spec.roofLabel}
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {showCaption && (
        <p className="text-xs text-sand-400 mt-2 px-0.5">{spec.caption}</p>
      )}
    </div>
  );
}
