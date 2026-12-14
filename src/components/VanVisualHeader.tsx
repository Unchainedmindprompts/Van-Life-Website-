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
