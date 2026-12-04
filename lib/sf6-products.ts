export type ProductCategoryId =
  | "sf6-leakage"
  | "sf6-analysis"
  | "sf6-recovery"
  | "sf6-treatment"
  | "kitting-valves";

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  accent: string;
  heroImage: string;
}

export interface ProductSpecRow {
  name: string;
  value: string;
}

export interface ProductSpecGroup {
  groupName: string;
  rows: ProductSpecRow[];
}

export interface ProductOverviewSection {
  heading?: string;
  paragraphs: string[];
}

export interface ProductFaq {
  q: string;
  a: string;
}

export interface SF6Product {
  slug: string;
  model: string;
  name: string;
  category: ProductCategoryId;
  tag: string;
  shortDescription: string;
  cardImage: string;
  galleryImages: string[];
  pdfPath: string;
  keySpecs: { value: string; label: string }[];
  applications: string[];
  specialFeatures: string[];
  overviewSections: ProductOverviewSection[];
  specGroups: ProductSpecGroup[];
  faqs: ProductFaq[];
}

export const productCategories: ProductCategory[] = [
  {
    id: "sf6-leakage",
    name: "SF6 Leakage Detection & Monitoring",
    shortName: "SF6 Leakage",
    eyebrow: "DETECTION · QUANTIFICATION · CONTINUOUS ALARM",
    description:
      "Portable qualitative & quantitative NDIR leak detectors and fixed GIS room monitors for rapid leak tracing and continuous safety surveillance.",
    accent: "from-sky-500 to-cyan-300",
    heroImage: "/images/sf6/home/leak-detector.png",
  },
  {
    id: "sf6-analysis",
    name: "SF6 Gas Analysis",
    shortName: "SF6 Analysis",
    eyebrow: "PURITY · MOISTURE · DECOMPOSITION PRODUCTS",
    description:
      "Portable multi-parameter SF6 analyzers featuring direct sampling, zero-emission pump-back return, and smart digital connectivity.",
    accent: "from-blue-500 to-sky-300",
    heroImage: "/images/sf6/home/free-emission-analyzer.png",
  },
  {
    id: "sf6-recovery",
    name: "SF6 Recovery & Gas Handling",
    shortName: "SF6 Recovery",
    eyebrow: "OIL-FREE RECOVERY · EVACUATION · REFILLING",
    description:
      "Compact to high-capacity SF6 gas handling units engineered for routine MV switchgear maintenance through large-volume HV GIS servicing.",
    accent: "from-cyan-500 to-blue-400",
    heroImage: "/images/sf6/products/lr151/card.png",
  },
  {
    id: "sf6-treatment",
    name: "SF6 Treatment & Purification Systems",
    shortName: "SF6 Treatment",
    eyebrow: "DUAL-COLUMN RECTIFICATION · UHV GIS · WORKSTATIONS",
    description:
      "Deep purification, centralized rectification centers, mobile full-process workstations, and dedicated 1000 kV UHV GIS gas handling systems.",
    accent: "from-indigo-500 to-sky-400",
    heroImage: "/images/sf6/home/purification-system.jpg",
  },
  {
    id: "kitting-valves",
    name: "Kitting, Couplings & Filling Sets",
    shortName: "Kitting & Valves",
    eyebrow: "PRESSURE CONTROL · CLEAN FILLING · COUPLINGS",
    description:
      "Precision pressure regulation sets, DN20/DN8 couplings, stainless-steel hoses, and cylinder adapters for clean, controlled SF6 transfer.",
    accent: "from-sky-400 to-teal-300",
    heroImage: "/images/sf6/products/lk-jfp/card.png",
  },
];

export const sf6Products: SF6Product[] = [
  // ================= SF6 LEAKAGE =================
  {
    slug: "ll31",
    model: "LL31",
    name: "Refrigerant & SF6 Qualitative Leak Detector",
    category: "sf6-leakage",
    tag: "7-Level Sensitivity · Progressive Alarm",
    shortDescription:
      "Portable detector for tracing SF6 leaks around switchgear, joints and sealing points.",
    cardImage: "/images/sf6/products/ll31/gallery-1.png",
    galleryImages: [
      "/images/sf6/products/ll31/gallery-1.png",
      "/images/sf6/products/ll31/gallery-2.png",
    ],
    pdfPath: "/downloads/products/ll31.pdf",
    keySpecs: [
      { value: "< 3 g/year", label: "SF6 Sensitivity" },
      { value: "7 Levels", label: "Sensitivity" },
      { value: "18 Levels", label: "Leak Indication" },
      { value: "35 cm", label: "Flexible Probe" },
    ],
    applications: [
      "Locating SF6 leakage points on circuit breakers, GIS and other SF6-filled electrical equipment during inspection and maintenance",
      "Follow-up leak tracing after gas loss or a fixed monitoring system indicates a suspected SF6 leak",
    ],
    specialFeatures: [
      "Seven selectable sensitivity levels provide up to 64× adjustment for leak tracing",
      "18-stage tri-color LED indication and audible response show changes in relative leak intensity",
      "Reset function allows the detector to establish a new reference level when background gas concentration changes",
      "Mechanical pump sampling draws gas continuously to the sensing tip during inspection",
      "35 cm flexible probe provides easier access around joints, valves and confined leakage points",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LL31 Portable SF6 Qualitative Leak Detector is designed for tracing SF6 leaks in circuit breakers, switchgear and other SF6-filled electrical equipment. It provides a relative indication of leak intensity, helping technicians move from a suspected leakage area toward the point with the strongest response.",
        ],
      },
      {
        heading: "Adjustable leak tracing",
        paragraphs: [
          "The LL31 provides seven sensitivity levels, with each increase raising the relative sensitivity and a total adjustment range of up to 64 times. As the probe approaches a higher SF6 concentration, the audible response and tri-color LED indication increase progressively, helping the operator narrow down the leak location.",
          "The reset function can establish a new reference level during inspection. This is useful when background gas is already present or when the detector reaches a high response before the exact leakage point has been found.",
        ],
      },
      {
        heading: "Field operation",
        paragraphs: [
          "A mechanical sampling pump continuously draws gas toward the sensing tip, while the flexible probe allows technicians to inspect connections, sealing points and other difficult-to-reach areas. The cordless handheld design and direct visual indication make the LL31 suitable for routine SF6 leak tracing in substations and switchgear maintenance work.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Detection Technology", value: "Negative Corona Discharge" },
          { name: "Sensitivity", value: "14 g/year (< 3 g/year SF6)" },
          { name: "Operating Temperature", value: "0°C to +52°C" },
          { name: "Power Supply", value: "3 V DC, 2 × C-Cell Alkaline Batteries" },
          { name: "Sensor Life", value: "2,000 hours" },
          { name: "Reset Time", value: "1 second" },
          { name: "Warm-up Time", value: "2 seconds" },
          { name: "Probe Length", value: "35.5 cm" },
          { name: "Sampling Method", value: "Built-in Mechanical Pump" },
          { name: "Leak Indication Levels", value: "18 Levels, Tri-Color LED" },
          { name: "Dimensions", value: "229 × 57 × 57 mm" },
          { name: "Weight", value: "560 g" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can the LL31 help me locate the actual SF6 leak point?",
        a: "Yes. The LL31 is designed for qualitative leak tracing. As the probe moves toward a higher SF6 concentration, the audible and visual indication increases, helping the operator narrow down the suspected leakage point.",
      },
      {
        q: "Does the LL31 provide ppm or g/year leak-rate readings?",
        a: "No. The LL31 is primarily a qualitative leak detector. It indicates relative leakage intensity to help locate a leak, but it does not provide the same quantitative ppm or leak-rate readout as a quantitative SF6 detector.",
      },
      {
        q: "How should I use the seven sensitivity levels when searching for a leak?",
        a: "The sensitivity can be increased when the leak response is weak and reduced when the signal becomes too strong. This allows the operator to move from wider screening toward closer leak-point tracing without changing instruments.",
      },
      {
        q: "Can the LL31 still be used if some SF6 is already present in the surrounding air?",
        a: "The reset function allows the detector to establish a new reference level and ignore the existing background concentration. The instrument can then respond to concentrations above that new reference while the operator continues tracing the leak.",
      },
      {
        q: "Is the LL31 suitable for routine GIS and circuit-breaker inspections?",
        a: "Yes. It is intended for field leak inspection of SF6 electrical equipment and is especially useful for checking joints, seals and other suspected leakage locations during routine maintenance.",
      },
    ],
  },
  {
    slug: "ll32",
    model: "LL32",
    name: "SF6 Infrared Leak Detector",
    category: "sf6-leakage",
    tag: "0.1 ppm · Quantitative · Fast Response",
    shortDescription:
      "Portable NDIR leak detector for locating and quantifying small SF6 leaks in gas-insulated equipment.",
    cardImage: "/images/sf6/products/ll32/card.png",
    galleryImages: [
      "/images/sf6/products/ll32/gallery-2.png",
      "/images/sf6/products/ll32/gallery-1.jpg",
    ],
    pdfPath: "/downloads/products/ll32.pdf",
    keySpecs: [
      { value: "0.1 ppm", label: "Resolution" },
      { value: "NDIR", label: "Measuring Technology" },
      { value: "1–5 s", label: "Response Time" },
      { value: "0–1,500 ppm", label: "Measurement Range" },
    ],
    applications: [
      "Locating and quantifying SF6 leaks in GIS, ring main units and other SF6-filled equipment",
      "Leak-rate measurement for tightness verification and final inspection of SF6-filled equipment",
      "Post-maintenance leak checks after gas handling, repair or component replacement",
    ],
    specialFeatures: [
      "0.1 ppm resolution with dual measuring ranges of 0–50 ppm and 0–1,500 ppm",
      "Displays readings in both ppm and g/y for quantitative leak assessment",
      "1–5 s response time with built-in pump sampling",
      "Extended probe for easy access to valves, flanges and confined inspection points",
      "Automatic zero correction helps maintain stable real-time readings",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LL32 Portable SF6 Gas Leak Detector is designed for locating and quantifying SF6 leaks in GIS, ring main units and other gas-insulated equipment. It provides real-time concentration readings in ppm and leak-rate values in g/y, helping technicians identify leakage points and assess the extent of gas loss.",
        ],
      },
      {
        heading: "Infrared technology",
        paragraphs: [
          "The LL32 uses non-dispersive infrared (NDIR) technology for SF6 detection. With a resolution of 0.1 ppm and dual measuring ranges of 0–50 ppm and 0–1,500 ppm, the instrument can detect small changes in SF6 concentration around potential leakage points.",
          "A built-in sampling pump continuously draws the surrounding gas through the measurement system, providing a response time of 1–5 seconds. Automatic zero correction compensates for baseline drift during use and helps maintain stable real-time readings.",
        ],
      },
      {
        heading: "Simple operation",
        paragraphs: [
          "The handheld design allows technicians to move the sampling probe around valves, flanges, joints and other areas where SF6 leakage may occur. The probe also makes it easier to inspect confined or difficult-to-reach points during routine maintenance.",
          "Measurement values are displayed in real time, while audible and visual alarms provide immediate indication when the selected alarm level is reached. This allows technicians to move systematically along potential leakage points and respond quickly to changes in SF6 concentration.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Measuring Principle", value: "NDIR (Non-Dispersive Infrared)" },
          { name: "Measuring Ranges", value: "0–1,000 ppm / 0–1,500 ppm (0–50 ppm low range)" },
          { name: "Resolution", value: "0.1 ppm / 1 ppm" },
          { name: "Accuracy", value: "±2% F.S" },
          { name: "Sampling Method", value: "Built-in pump" },
          { name: "Response Time", value: "1–5 seconds" },
          { name: "Protection Warm-up Time", value: "100 seconds" },
          { name: "Probe Rod Length", value: "22 cm" },
          { name: "Sensor Life", value: "10 years" },
          { name: "Alarm Method", value: "Sound and light" },
          { name: "Operating Temperature", value: "-20°C to +60°C" },
          { name: "Battery", value: "4.2 V DC / 2,200 mAh lithium battery" },
          { name: "Dimensions", value: "300 × 100 × 80 mm (L×W×H)" },
          { name: "Weight", value: "700 g" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can the LL32 locate the actual SF6 leak point?",
        a: "Yes. The LL32 is designed for point-by-point inspection around valves, flanges, joints and sealing connections. The built-in sampling pump draws gas continuously through the detector, while the 1–5 s response time helps technicians follow changes in SF6 concentration as the probe is moved around a suspected leakage area.",
      },
      {
        q: "What does the 0.1 ppm specification mean in actual leak inspection?",
        a: "The 0.1 ppm value is the instrument's concentration resolution. It allows small changes in SF6 concentration to be observed when the probe is moved around potential leakage points. It should not be interpreted as a 0.1 ppm leak-rate limit.",
      },
      {
        q: "When should I use ppm and when should I use g/y?",
        a: "Use ppm to observe the local SF6 concentration around a suspected leakage point and to compare changes as the probe is moved. The g/y reading provides a quantitative leak-rate value that can be used when the amount of gas loss needs to be assessed or recorded.",
      },
      {
        q: "Can the LL32 be used after an SF6 leak has been repaired?",
        a: "Yes. After repair, seal replacement or other gas-handling work, the LL32 can be used to recheck the repaired area and surrounding connections. Real-time concentration readings and quantitative leak values help technicians verify whether leakage is still present.",
      },
    ],
  },
  {
    slug: "ll33",
    model: "LL33",
    name: "Infrared Refrigerant Leak Detector",
    category: "sf6-leakage",
    tag: "Infrared Sensing · Multi-Refrigerant",
    shortDescription:
      "Handheld infrared leak detector for locating refrigerant leaks in HVAC/R systems.",
    cardImage: "/images/sf6/products/ll33/card.png",
    galleryImages: [
      "/images/sf6/products/ll33/gallery-1.png",
      "/images/sf6/products/ll33/gallery-2.png",
    ],
    pdfPath: "/downloads/products/ll33.pdf",
    keySpecs: [
      { value: "0.14 oz/yr", label: "Max Sensitivity" },
      { value: "30 s", label: "Warm-up Time" },
      { value: "8 h", label: "Battery Life" },
      { value: "10 Years", label: "Sensor Life" },
    ],
    applications: [
      "Locating refrigerant leaks during maintenance and repair of air-conditioning, refrigeration and cold-storage systems",
      "Leak inspection of automotive A/C and HVAC/R systems using CFC, HCFC, HFC, HC, HFO or blended refrigerants",
    ],
    specialFeatures: [
      "Infrared sensing provides stable refrigerant detection with strong resistance to interference and sensor poisoning",
      "Three selectable sensitivity levels help technicians adapt the detector to different leak-inspection conditions",
      "Detects CFCs, HCFCs, HFCs, HCs, HFOs and blended refrigerants, including R32 and R1234yf",
      "2.8-inch TFT display with peak indication helps operators identify changes while tracing a leak",
      "30-second warm-up and up to 8 hours of battery operation support routine field service",
    ],
    overviewSections: [
      {
        heading: "Infrared refrigerant detection",
        paragraphs: [
          "The LL33 Infrared Refrigerant Leak Detector is designed for locating refrigerant leaks during HVAC/R maintenance and repair. It detects a wide range of halogenated refrigerants, including CFCs, HCFCs, HFCs, HCs, HFOs and refrigerant blends, making it suitable for air-conditioning, refrigeration and automotive A/C service.",
          "The infrared sensor detects changes in refrigerant concentration through infrared absorption at a selected wavelength. Compared with heated-diode sensing, the infrared method offers stronger resistance to interference and sensor poisoning, while supporting a longer sensor service life.",
        ],
      },
      {
        heading: "Leak location in field service",
        paragraphs: [
          "Three sensitivity levels allow the operator to adjust the detector to the inspection task. The flexible probe can be moved around joints, fittings and other suspected leakage areas, while the TFT display and peak indication provide a clear visual reference as the refrigerant signal changes.",
          "The LL33 requires approximately 30 seconds to warm up and provides up to 8 hours of operation per charge, making it suitable for repeated leak checks during routine HVAC/R service. The infrared sensor is rated for a service life of up to 10 years.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Detection Technology", value: "NDIR (Non-Dispersive Infrared)" },
          { name: "Detection Sensitivity", value: "Max. 4 g/year (0.14 oz/year), 1–14 g/year range" },
          { name: "Display", value: "2.8-inch TFT Display" },
          { name: "Warm-up Time", value: "Approximately 30 seconds" },
          { name: "Battery Capacity", value: "3,000 mAh (up to 8 h runtime)" },
          { name: "Charging Input", value: "5 V DC, 1 A" },
          { name: "Sensitivity Adjustment", value: "Manual, 3 levels" },
          { name: "Sensor Life", value: "10 years" },
          { name: "Operating Temperature", value: "-10°C to +52°C" },
          { name: "Operating Humidity", value: "50–85% RH" },
          { name: "Dimensions", value: "201 × 86 × 38 mm (L×W×H)" },
          { name: "Weight", value: "415 g" },
        ],
      },
    ],
    faqs: [
      {
        q: "Will the LL33 detect the refrigerant used in my system?",
        a: "The LL33 detects a wide range of halogenated refrigerants, including CFCs, HCFCs, HFCs, HCs, HFOs and blends. Supported examples include R32 and R1234yf. Confirm the refrigerant used in your system if compatibility needs to be checked before purchase.",
      },
      {
        q: "Why choose an infrared detector instead of a heated-diode leak detector?",
        a: "Infrared sensing is less susceptible to interference and sensor poisoning and is designed for longer sensor life. This makes it suitable for technicians who carry out refrigerant leak checks regularly.",
      },
      {
        q: "Can I adjust the sensitivity while searching for a leak?",
        a: "Yes. The LL33 provides high, medium and low sensitivity settings, allowing the detector response to be adjusted for different leak-inspection conditions.",
      },
      {
        q: "Can the LL33 be used for both HVAC/R and automotive A/C service?",
        a: "Yes. It is intended for refrigerant leak inspection in air-conditioning and refrigeration systems and is also specified for automotive A/C leak detection.",
      },
      {
        q: "How often does the infrared sensor need to be replaced?",
        a: "The infrared sensor is specified with a service life of up to 10 years, reducing the need for frequent sensor replacement during normal use.",
      },
    ],
  },
  {
    slug: "ll34",
    model: "LL34",
    name: "Fixed SF6 Room Monitor",
    category: "sf6-leakage",
    tag: "Dual-wavelength NDIR · Remote Monitoring",
    shortDescription:
      "Fixed monitor for continuous SF6, O2, temperature and humidity monitoring in GIS and switchgear rooms.",
    cardImage: "/images/sf6/products/ll34/gallery-1.png",
    galleryImages: [
      "/images/sf6/products/ll34/gallery-1.png",
      "/images/sf6/products/ll34/gallery-2.png",
    ],
    pdfPath: "/downloads/products/ll34.pdf",
    keySpecs: [
      { value: "Dual-wave NDIR", label: "SF6 Sensing" },
      { value: "4 Parameters", label: "SF6 · O2 · T · RH" },
      { value: "RS-485", label: "Wired Communication" },
      { value: "Zigbee", label: "Wireless Communication" },
    ],
    applications: [
      "Continuous SF6 and oxygen monitoring in GIS rooms, switchgear rooms and other indoor areas where SF6-filled equipment is installed",
      "Fixed environmental monitoring and alarm for locations where SF6 leakage or oxygen depletion needs to be detected continuously",
    ],
    specialFeatures: [
      "Dual-wavelength NDIR sensing for continuous SF6 concentration monitoring",
      "Simultaneous monitoring of SF6, oxygen, temperature and humidity",
      "Adjustable alarm thresholds with external sound and light alarm output",
      "RS-485 and Zigbee communication for remote data and alarm-status transmission",
      "Local OLED display with on-site or remote calibration support",
    ],
    overviewSections: [
      {
        heading: "Continuous room monitoring",
        paragraphs: [
          "The LL34 Fixed SF6 Room Monitor is designed for continuous environmental monitoring in GIS rooms, switchgear rooms and other areas where SF6-filled equipment is installed. It monitors SF6 concentration, oxygen, temperature and humidity at the same time, giving operators a clear view of room conditions without relying only on periodic manual inspection.",
          "Dual-wavelength NDIR sensing is used for SF6 measurement, while the local OLED display shows current readings directly at the monitoring point.",
        ],
      },
      {
        heading: "Alarm and remote monitoring",
        paragraphs: [
          "Alarm thresholds can be set according to the monitoring requirement. When an abnormal SF6 concentration or oxygen condition is detected, the LL34 can activate external sound and light alarms to provide an immediate warning.",
          "RS-485 and Zigbee communication allow measurement data, settings and relay status to be transmitted to a host or monitoring system. The monitor also supports local or remote calibration, making it suitable for fixed multi-point monitoring installations.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Sulfur Hexafluoride (SF6) Gas",
        rows: [
          { name: "SF6 Measuring Range", value: "0–1,500 µmol/mol" },
          { name: "Maximum Permissible Error", value: "±5% (displayed values)" },
          { name: "Repeatability", value: "≤3%" },
          { name: "Response Time", value: "< 60 s" },
        ],
      },
      {
        groupName: "Oxygen (O2)",
        rows: [
          { name: "Measuring Range", value: "0–25% vol" },
          { name: "Maximum Permissible Error", value: "±0.5% (volume ratio)" },
          { name: "Repeatability", value: "≤1%" },
          { name: "Response Time", value: "< 60 s" },
        ],
      },
      {
        groupName: "Temperature & Humidity",
        rows: [
          { name: "Temperature Range", value: "-40°C to +100°C (±2°C)" },
          { name: "Humidity Range", value: "0–99% RH (±5% RH)" },
        ],
      },
      {
        groupName: "Electrical & Physical",
        rows: [
          {
            name: "Alarm Output",
            value: "SPDT electronic relay, 5 A @ 250 VAC / 5 A @ 30 VDC (inductive 50 VA)",
          },
          { name: "Input Voltage", value: "24 VDC ±15%" },
          { name: "Power", value: "3 W / channel" },
          { name: "Insulation Resistance", value: "≥100 MΩ" },
          { name: "Dielectric Withstand Voltage", value: "1,500 V" },
          { name: "Dimensions", value: "174 × 110 × 66 mm (L×W×H)" },
          { name: "Weight", value: "0.6 kg" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can the LL34 locate the exact SF6 leak point?",
        a: "No. The LL34 is designed for continuous room monitoring and alarm rather than pinpoint leak location. If an abnormal SF6 concentration is detected, a portable leak detector can then be used to locate the leakage point on the equipment.",
      },
      {
        q: "Why does the LL34 monitor oxygen as well as SF6?",
        a: "The LL34 monitors both SF6 concentration and oxygen condition in the room. This allows the system to provide a broader indication of the indoor environment when SF6 leakage or oxygen depletion is a concern.",
      },
      {
        q: "Can the alarm levels be adjusted for different sites?",
        a: "Yes. Alarm thresholds can be set according to the monitoring requirement, allowing the LL34 to be adapted to different GIS rooms, switchgear rooms and operating procedures.",
      },
      {
        q: "Can the LL34 connect to a central monitoring system?",
        a: "Yes. The monitor supports RS-485 and Zigbee communication for transmitting measurement data, settings and relay status to a host or monitoring system.",
      },
      {
        q: "Can the LL34 be used as part of a multi-point room monitoring system?",
        a: "Yes. The LL34 is suitable for fixed monitoring at multiple locations within an SF6 equipment area. Communication interfaces allow individual monitoring points to be connected to a central system for remote supervision.",
      },
    ],
  },

  // ================= SF6 ANALYSIS =================
  {
    slug: "la912",
    model: "LA912",
    name: "High-accuracy SF6 Gas Analyzer",
    category: "sf6-analysis",
    tag: "Independent Gas Paths · Direct Sampling",
    shortDescription:
      "Portable analyzer for SF6 purity, moisture and decomposition-gas measurement in GIS and switchgear.",
    cardImage: "/images/sf6/products/la912/card.png",
    galleryImages: [
      "/images/sf6/products/la912/gallery-2.png",
      "/images/sf6/products/la912/gallery-1.png",
    ],
    pdfPath: "/downloads/products/la912.pdf",
    keySpecs: [
      { value: "0–100% vol", label: "SF6 Purity" },
      { value: "±2% F.S", label: "Purity Accuracy" },
      { value: "-80 to +20 °C", label: "Dew Point" },
      { value: "4 Gases", label: "SO2 · H2S · CO · HF" },
    ],
    applications: [
      "On-site analysis of SF6 purity, moisture and decomposition products in GIS, circuit breakers and other SF6-filled equipment",
    ],
    specialFeatures: [
      "Measures SF6 purity, moisture and decomposition products with one instrument",
      "Independent gas paths and a multi-sensor arrangement help reduce cross-sensitivity",
      "Automatic zero and span calibration of the moisture sensor",
      "Real-time flow and temperature compensation help maintain stable measurement",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LA912 Portable SF6 Gas Analyzer is designed for precise multi-parameter analysis of SF6 during field inspection and maintenance. This version uses direct sampling without a pump-back system and measures SF6 purity, moisture and decomposition products in one instrument.",
        ],
      },
      {
        heading: "Measurement-focused design",
        paragraphs: [
          "Independent gas paths and a multi-sensor arrangement help reduce cross-sensitivity during multi-parameter analysis. Automatic zero and span calibration of the moisture sensor, together with real-time flow and temperature compensation, helps maintain consistent measurement under changing field conditions.",
          "The analyzer also supports conversion between mass and volume ratios for SF6 purity and automatic conversion of moisture values to standard reference conditions.",
        ],
      },
      {
        heading: "Field operation",
        paragraphs: [
          "Measurement values are displayed in real time on the colour touchscreen and can be stored for later review, printing and data management. Direct sampling keeps the measurement workflow straightforward, while integrated file management supports recording and reviewing field test results.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Purity",
        rows: [
          { name: "Measuring Principle", value: "Thermal conductivity" },
          { name: "Measuring Range", value: "0–100% vol" },
          { name: "Measuring Accuracy", value: "±2% F.S" },
          { name: "Resolution", value: "≤0.1%" },
          { name: "Response Time", value: "≤30 s" },
        ],
      },
      {
        groupName: "Moisture",
        rows: [
          { name: "Measuring Principle", value: "Resistance-capacitance" },
          { name: "Measuring Range", value: "-80°C to +20°C" },
          { name: "Accuracy", value: "±2°C" },
          { name: "Resolution", value: "≤0.1°C" },
          { name: "Response Time", value: "≤3 min" },
        ],
      },
      {
        groupName: "Decomposition Products",
        rows: [
          {
            name: "Measuring Range",
            value:
              "SO2: 0–100 ppm, H2S: 0–100 ppm, CO: 0–500 ppm, HF: 0–10 ppm; SO2 (estimated): 0–2,000 ppm (overloaded to 5,000 ppm)",
          },
          {
            name: "Accuracy",
            value:
              "SO2, H2S: ±0.5 ppm (0–10 ppm), ±5% (10–100 ppm); CO: ±2 ppm (0–50 ppm), ±4% (50–500 ppm)",
          },
          { name: "Response Time", value: "< 60 s" },
        ],
      },
      {
        groupName: "Technical Data",
        rows: [
          { name: "Power", value: "220 VAC ±10%, 50 Hz (4 W)" },
          { name: "Battery", value: "7.2 V, 8,000 mAh lithium battery" },
          { name: "Gas Pressure", value: "0.1–0.6 MPa" },
          { name: "Environment Temperature", value: "-20°C to +50°C" },
          { name: "Environment Humidity", value: "15–90% RH (No condensation)" },
          { name: "Dimensions", value: "310 × 280 × 150 mm (L×W×H)" },
          { name: "Weight", value: "8 kg" },
        ],
      },
    ],
    faqs: [
      {
        q: "What does 'Direct Sampling' mean in actual field use?",
        a: "Direct sampling means that the gas passes through the analyzer for measurement without an integrated pump-back process. Unlike the pump-back version, the sampled SF6 is not automatically returned to the gas compartment after the test, so sample-gas handling should follow the site procedure.",
      },
      {
        q: "What supports stable measurement in the LA912?",
        a: "Independent gas paths and a multi-sensor arrangement help reduce cross-sensitivity during multi-parameter analysis. The analyzer also uses real-time flow and temperature compensation, while the moisture sensor performs automatic zero and span calibration.",
      },
      {
        q: "How should I interpret the purity and dew-point accuracy specifications?",
        a: "SF6 purity is measured over a 0–100% vol range with an accuracy of ±2% F.S and a resolution of ≤0.1%. Dew point is measured from -80 to +20 °C with an accuracy of ±2 °C. These specifications should be considered together with the required gas-quality limits for the intended application.",
      },
      {
        q: "Is the LA912 suitable for repeated field measurements on different GIS compartments?",
        a: "Yes. The analyzer is designed for portable field testing, with real-time display, internal data storage and file-management functions. For repeated measurements, operators should also consider how the sampled SF6 will be handled because this version does not include automatic pump-back.",
      },
    ],
  },
  {
    slug: "la913",
    model: "LA913",
    name: "SF6 Gas Analyzer with Pump-back System",
    category: "sf6-analysis",
    tag: "Zero-emission Sampling · Pump-back System",
    shortDescription:
      "Multi-parameter gas analysis with automatic sample gas return for zero-emission SF6 testing.",
    cardImage: "/images/sf6/products/la913/card.png",
    galleryImages: [
      "/images/sf6/products/la913/gallery-1.png",
      "/images/sf6/products/la913/gallery-2.png",
    ],
    pdfPath: "/downloads/products/la913.pdf",
    keySpecs: [
      { value: "6 Parameters", label: "Purity, Dew Point, SO2, H2S, CO, H2" },
      { value: "Pump-back", label: "Sample Gas Return" },
      { value: "10.4\" Touch", label: "Auto Result Lock" },
      { value: "> 12 h", label: "Battery Endurance" },
    ],
    applications: [
      "On-site SF6 gas quality assessment in GIS, circuit breakers and other gas-insulated equipment during maintenance and service",
      "Verification of SF6 condition before and after gas handling, including recovered gas before reuse or refilling",
    ],
    specialFeatures: [
      "Zero-emission sampling with automatic return of the sampled SF6 to the gas compartment",
      "Measures SF6 purity, dew point, SO2, H2S, CO and H2 with one instrument",
      "One-touch measurement continues until the readings are stable, then locks the results automatically",
      "Integrated diagnostic function evaluates gas condition against selected criteria",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LA913 SF6 Gas Analyzer with Pump-back System combines six-parameter gas analysis with automatic sample gas return. It is designed for SF6 gas-quality assessment during maintenance and gas handling, including checks before gas reuse or refilling. After measurement, the sampled gas can be returned to the gas compartment instead of being intentionally released.",
        ],
      },
      {
        heading: "Design",
        paragraphs: [
          "A 10.4-inch touchscreen provides clear access to measurement values and operating functions, while physical keys offer an additional means of control. Automatic gas-flow adjustment maintains suitable sampling conditions throughout the measurement.",
          "With one-touch operation, the analyzer continues measuring until the readings meet the required stability criteria and then locks the results automatically. An integrated diagnostic function compares the measured values with selected criteria to support on-site gas-condition assessment.",
        ],
      },
      {
        heading: "Field use",
        paragraphs: [
          "The pump-back system enables zero-emission sampling during routine SF6 testing. Once measurement is complete, the sampled SF6 can be pumped directly back into the gas compartment. When direct return is not required, the gas can also be recovered to an external gas bag or suitable storage container for further handling.",
          "Rechargeable battery operation, internal data storage and USB export support mobile field measurement. The wheeled protective case makes the analyzer easier to transport between measurement locations and protects the instrument in demanding field environments.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Purity",
        rows: [
          { name: "Measuring Principle", value: "Thermal conductivity" },
          { name: "Measuring Range", value: "0–100% vol" },
          { name: "Measuring Accuracy", value: "±0.2% (volume percentage)" },
          { name: "Response Time (T90)", value: "< 60 s" },
        ],
      },
      {
        groupName: "Moisture",
        rows: [
          { name: "Measuring Principle", value: "Resistance-capacitance" },
          { name: "Measuring Range", value: "-60°C to +20°C" },
          { name: "Accuracy", value: "±2°C" },
          { name: "Response Time", value: "≤3 min" },
        ],
      },
      {
        groupName: "Decomposition Products",
        rows: [
          { name: "Measuring Range", value: "SO2: 0–100 ppm, H2S: 0–100 ppm, CO: 0–500 ppm" },
          { name: "Response Time", value: "< 60 s" },
        ],
      },
      {
        groupName: "Technical Data",
        rows: [
          { name: "Touch Screen", value: "10.4\"" },
          { name: "Battery", value: "5,200 mAh rechargeable Li-ion battery" },
          { name: "Power", value: "Input: 100–240 VAC, 50/60 Hz; Output: 29.4 V 2.0 A, 58.8 W max" },
          { name: "Charging Time", value: "≤6 h" },
          { name: "Endurance", value: "> 12 h" },
          { name: "Environment Temperature", value: "-10°C to +40°C" },
          { name: "Environment Humidity", value: "15–90% RH (No condensation)" },
          { name: "Dimensions", value: "560 × 455 × 265 mm (L×W×H)" },
          { name: "Weight", value: "25 kg" },
        ],
      },
    ],
    faqs: [
      {
        q: "Why choose the LA913 with a pump-back system instead of a standard SF6 analyzer?",
        a: "The pump-back system returns the sampled SF6 after measurement instead of intentionally releasing it to the atmosphere. This is especially useful when repeated gas-quality measurements are required or when minimizing SF6 loss is an important part of the maintenance procedure.",
      },
      {
        q: "Does 'zero-emission sampling' mean that no SF6 is released during testing?",
        a: "Zero-emission sampling refers to the normal sample-handling process: the measured SF6 is returned to the gas compartment rather than intentionally vented after analysis. It should not be interpreted as a guarantee that no fugitive gas loss can occur anywhere in the complete test setup.",
      },
      {
        q: "Where does the sampled SF6 go after the measurement is complete?",
        a: "The sampled gas can be pumped directly back into the gas compartment. If direct return is not required, it can also be recovered to an external gas bag or suitable storage container for further handling.",
      },
      {
        q: "Can the LA913 be used to check recovered SF6 before reuse or refilling?",
        a: "Yes. The analyzer can measure SF6 purity, dew point and decomposition gases in recovered SF6 before it is reused, treated or refilled. The measured values can then be compared with the applicable gas-quality requirements before the next handling step is selected.",
      },
      {
        q: "How does the automatic measurement know when the test is complete?",
        a: "After one-touch start, the analyzer continues measuring until the readings meet the selected stability criteria. The results are then locked automatically, reducing the need for the operator to decide manually when the values are stable enough to record.",
      },
    ],
  },
  {
    slug: "la915",
    model: "LA915",
    name: "Smart SF6 Gas Analyzer",
    category: "sf6-analysis",
    tag: "Advanced Connectivity · Digital Access",
    shortDescription:
      "Multi-parameter SF6 analysis with selectable channels, flexible testing modes and connected data access.",
    cardImage: "/images/sf6/products/la915/card.png",
    galleryImages: [
      "/images/sf6/products/la915/gallery-1.png",
      "/images/sf6/products/la915/gallery-2.png",
    ],
    pdfPath: "/downloads/products/la915.pdf",
    keySpecs: [
      { value: "Multi-gas", label: "Selectable Channels" },
      { value: "0.3–1 MPa", label: "Sample Pressure" },
      { value: "Wi-Fi · USB · LAN", label: "Connectivity" },
      { value: "8,000 mAh", label: "Battery" },
    ],
    applications: [
      "On-site analysis of SF6 gas quality and selected mixed-gas components in GIS, circuit breakers and other SF6-filled equipment during inspection and maintenance",
    ],
    specialFeatures: [
      "Selectable measurement channels for SF6 purity, moisture, O2, decomposition products and selected mixed-gas components",
      "Automatic, timed or manual measurement completion for different field test procedures",
      "Touchscreen and rotary-control operation with real-time measurement and status display",
      "Automatic sampling-pressure recognition within the 0.3–1 MPa operating range",
      "Wi-Fi, USB and LAN connectivity for data export, device setup and network access",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LA915 Smart SF6 Gas Analyzer is designed for multi-parameter gas-quality measurement during the inspection and maintenance of SF6-filled electrical equipment. Measurement channels can be selected according to the field task, including SF6 purity, moisture, O2, decomposition products and selected mixed-gas components.",
        ],
      },
      {
        heading: "Flexible measurement setup",
        paragraphs: [
          "Operators can configure the measurement type, gas source and test procedure according to the sensors installed in the instrument. Measurements can be completed automatically according to reading stability, by a preset time, or manually when required.",
          "The analyzer automatically recognizes sampling pressure within the specified 0.3–1 MPa range. The main screen displays selected gas parameters, real-time sensor values, gas flow and measurement status throughout the test.",
        ],
      },
      {
        heading: "Field operation and data access",
        paragraphs: [
          "The analyzer combines touchscreen operation with a rotary control for menu selection and confirmation. Status indicators provide a quick visual indication of normal, limit and alarm conditions during measurement.",
          "Wi-Fi, USB and LAN interfaces support measurement-data export, device setup and network access, while the internal rechargeable battery supports mobile field use. Before measurement, the gas path can be purged to reduce the influence of residual air on the test result.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "SF6 Gas Purity",
        rows: [
          { name: "Measurement Principle", value: "Thermal Conductivity" },
          { name: "Measurement Range", value: "0–100% vol." },
          { name: "Maximum Permissible Error", value: "±0.5% vol." },
        ],
      },
      {
        groupName: "Moisture",
        rows: [
          { name: "Measurement Principle", value: "Capacitive Sensor" },
          { name: "Measurement Range", value: "-60°C to +20°C" },
          { name: "Maximum Permissible Error", value: "±2°C" },
        ],
      },
      {
        groupName: "Decomposition Products (SO2 · H2S · CO)",
        rows: [
          { name: "Sulfur Dioxide (SO2)", value: "Electrochemical · 0–100 μL/L (±0.5 μL/L or ±5%)" },
          { name: "Hydrogen Sulfide (H2S)", value: "Electrochemical · 0–100 μL/L (±0.5 μL/L or ±5%)" },
          { name: "Carbon Monoxide (CO)", value: "Electrochemical · 0–500 μL/L (±2 μL/L or ±4%)" },
        ],
      },
    ],
    faqs: [
      {
        q: "When should I choose the LA915 instead of the other SF6 series analyzers?",
        a: "Choose the LA915 when flexible measurement configuration and digital data access are important for the field task. Measurement channels can be selected according to the installed sensors, while Wi-Fi, USB and LAN connectivity support data transfer, device setup and network access.",
      },
      {
        q: "Can I configure which gas parameters are measured?",
        a: "Yes. The measurement channels can be configured according to the sensors installed in the analyzer and the required field task. Depending on the configuration, the instrument can measure SF6 purity, moisture, O2, decomposition products and selected mixed-gas components.",
      },
      {
        q: "What is the difference between automatic, timed and manual measurement modes?",
        a: "Automatic mode ends the measurement when the readings meet the stability criteria. Timed mode runs the test for a preset period, while manual mode allows the operator to decide when the measurement is complete. This gives technicians more flexibility for different test procedures and gas conditions.",
      },
      {
        q: "What does the 0.3–1 MPa sample-pressure range mean for field testing?",
        a: "The analyzer is designed to accept sample gas within the specified 0.3–1 MPa operating range. It recognizes the sampling pressure during measurement, helping the operator confirm that the connected gas source is within the intended test range.",
      },
      {
        q: "Can the LA915 still be used if there is no network connection on site?",
        a: "Yes. Gas measurement does not depend on a network connection. The analyzer can be operated locally using the touchscreen and rotary control, while measurement data can be stored in the instrument and exported later through USB.",
      },
    ],
  },

  // ================= SF6 RECOVERY =================
  {
    slug: "lr051",
    model: "LR051",
    name: "Compact SF6 Service Unit",
    category: "sf6-recovery",
    tag: "Oil-free Recovery · PLC Control",
    shortDescription:
      "Compact SF6 handling unit for routine recovery, evacuation, filtration and refilling.",
    cardImage: "/images/sf6/products/lr051/card.png",
    galleryImages: [
      "/images/sf6/products/lr051/gallery-2.png",
      "/images/sf6/products/lr051/gallery-1.png",
    ],
    pdfPath: "/downloads/products/lr051.pdf",
    keySpecs: [
      { value: "15 m³/h", label: "Oil-free Compressor" },
      { value: "17 m³/h", label: "Vacuum Pump" },
      { value: "70 L", label: "Storage Tank" },
      { value: "12\"", label: "Touchscreen" },
    ],
    applications: [
      "Recovery, evacuation, filtration and refilling of SF6 in GIS, circuit breakers and other gas-insulated equipment during maintenance and service",
    ],
    specialFeatures: [
      "PLC-controlled recovery, evacuation and refilling in one compact unit",
      "Oil-free compression for SF6 recovery, including recovery under negative-pressure conditions",
      "Molecular-sieve filtration and drying for recovered SF6",
      "Vacuum and pressure monitoring across all key handling stages",
    ],
    overviewSections: [
      {
        heading: "Compact field operation",
        paragraphs: [
          "The LR051 Compact SF6 Service Unit is designed for routine maintenance of gas-insulated equipment where a full-scale gas handling system is not required. Its wheeled construction allows the unit to be moved easily between service locations and positioned close to the equipment being maintained.",
        ],
      },
      {
        heading: "Streamlined service workflow",
        paragraphs: [
          "Recovery, evacuation, filtration and refilling can be carried out from the same service unit, reducing the need to connect and operate several separate devices during routine maintenance. Vacuum and pressure conditions can be monitored throughout the main handling stages, allowing technicians to manage the main gas-handling steps from one workstation.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Power Supply", value: "3 phases, 5 cores, AC 380 V ±10%, 50 Hz" },
          { name: "Working Temperature", value: "-10°C to +50°C" },
          { name: "Working Humidity", value: "< 85% (no condensation)" },
          { name: "Oil-free Compressor", value: "15 m³/h" },
          { name: "Oil-free Vacuum Compressor", value: "7.2 m³/h, final vacuum < 1 mbar" },
          { name: "Vacuum Pump", value: "17 m³/h, final vacuum < 1 mbar" },
          { name: "Storage Tank", value: "70 L" },
          { name: "Operation Mode", value: "12\" touch screen (PLC)" },
          { name: "Dust Filter Precision", value: "< 1 μm" },
          { name: "Annual Leakage Rate", value: "≤1%" },
          { name: "Dimensions", value: "1,400 × 950 × 1,870 mm (L×W×H)" },
          { name: "Weight", value: "1,100 kg" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is the LR051 suitable for a complete SF6 maintenance cycle?",
        a: "Yes. The LR051 combines SF6 recovery, evacuation, filtration and refilling in one compact service unit. It is intended for routine maintenance work where these main gas-handling steps need to be carried out from the same workstation.",
      },
      {
        q: "Can the LR051 continue recovering SF6 after the gas compartment reaches negative pressure?",
        a: "Yes. The oil-free recovery system supports continued recovery under negative-pressure conditions, helping remove more residual SF6 after the main recovery stage.",
      },
      {
        q: "Does the LR051 purify recovered SF6 for direct reuse?",
        a: "The LR051 uses molecular-sieve filtration and drying to reduce moisture and impurities during gas handling. However, filtration alone does not confirm that the gas is suitable for direct reuse. Recovered SF6 should be analyzed against the applicable gas-quality requirements before it is returned to service.",
      },
      {
        q: "Is the built-in 70 L tank enough for my maintenance job?",
        a: "The 70 L tank is intended for routine gas-handling work and temporary storage within the LR051 system. Whether it is sufficient depends on the amount of SF6 in the equipment being serviced. For larger gas quantities or longer maintenance jobs, an external storage vessel or a higher-capacity gas handling unit may be more suitable.",
      },
    ],
  },
  {
    slug: "lr151",
    model: "LR151",
    name: "MV/HV SF6 Gas Handling Unit",
    category: "sf6-recovery",
    tag: "Gas/Liquid Transfer · External Gas Storage",
    shortDescription:
      "SF6 handling and storage unit for medium- and high-voltage GIS and switchgear maintenance.",
    cardImage: "/images/sf6/products/lr151/card.png",
    galleryImages: [
      "/images/sf6/products/lr151/gallery-1.png",
      "/images/sf6/products/lr151/gallery-2.png",
    ],
    pdfPath: "/downloads/products/lr151.pdf",
    keySpecs: [
      { value: "MV / HV", label: "Equipment Range" },
      { value: "15 m³/h", label: "Oil-free Compressor" },
      { value: "64 m³/h", label: "Vacuum Pump" },
      { value: "300–1,000 L", label: "Storage Capacity" },
    ],
    applications: [
      "SF6 recovery, storage and refilling during maintenance of medium-voltage switchgear, high-voltage GIS, circuit breakers and other gas-insulated equipment",
    ],
    specialFeatures: [
      "SF6 recovery and transfer to external storage tanks or cylinders",
      "Gas and liquid SF6 transfer for flexible storage and refilling",
      "Oil-free compression supports continued recovery under negative-pressure conditions",
      "Separate evacuation of equipment, pipelines and external storage vessels with vacuum monitoring",
      "Molecular-sieve drying and filtration during recovered-gas handling",
    ],
    overviewSections: [
      {
        heading: "MV/HV service capability",
        paragraphs: [
          "The LR151 SF6 Gas Handling Unit is designed for routine service of medium- and high-voltage gas-insulated equipment. Its 64 m³/h vacuum capacity and 300–1,000 L storage options make it suitable for maintenance jobs involving greater gas volumes and external gas storage.",
        ],
      },
      {
        heading: "Gas transfer and storage",
        paragraphs: [
          "Recovered SF6 can be transferred to an external tank or cylinder for temporary storage and subsequent reuse. Gas and liquid SF6 transfer provides flexibility for storage and refilling during longer maintenance work.",
          "Gas compartments, connecting pipelines and storage vessels can be evacuated before transfer or filling. After maintenance, the stored SF6 can be returned to the equipment for recommissioning.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Power Supply", value: "3 phases, 5 cores, AC 380 V ±10%, 50 Hz" },
          { name: "Rated Power", value: "25 kW" },
          { name: "Working Temperature", value: "-10°C to +40°C" },
          { name: "Working Humidity", value: "< 85% (no condensation)" },
          { name: "Oil-free Compressor", value: "15 m³/h" },
          { name: "Oil-free Vacuum Compressor", value: "15 m³/h, final vacuum ≤1 mbar" },
          { name: "Vacuum Pump", value: "64 m³/h, final vacuum ≤1 mbar" },
          { name: "Booster Speed", value: "5 m³/h" },
          { name: "Tank Options", value: "300 L / 600 L / 1,000 L (Design pressure: 50 bar)" },
          { name: "Operation Mode", value: "12\" touch screen" },
          { name: "Refrigeration Unit", value: "3P" },
          { name: "Dust Filter Precision", value: "< 1 μm" },
          { name: "Annual Leakage Rate", value: "≤1%" },
          { name: "Dimensions", value: "2,030 × 1,230 × 1,930 mm (L×W×H)" },
          { name: "Weight", value: "1,800 kg" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is the LR151 suitable for my GIS or circuit breaker?",
        a: "The LR151 is designed for medium- and high-voltage gas-insulated equipment, including 10–40.5 kV switchgear, 110 kV GIS and high-voltage circuit breakers. Final selection also depends on the SF6 quantity and required service capacity.",
      },
      {
        q: "Which storage size should I choose: 300 L, 600 L or 1,000 L?",
        a: "The storage configuration should match the amount of SF6 handled during one maintenance job. Larger gas quantities or longer service operations generally require more storage capacity.",
      },
      {
        q: "Can the LR151 handle both gaseous and liquid SF6 transfer?",
        a: "Yes. The LR151 supports both gas and liquid SF6 transfer, giving technicians more flexibility for storage and refilling during maintenance work.",
      },
      {
        q: "Can the LR151 continue recovery after the gas compartment falls below atmospheric pressure?",
        a: "Yes. Its oil-free recovery system supports continued recovery under negative-pressure conditions, helping reduce the amount of SF6 remaining in the equipment.",
      },
      {
        q: "Can the LR151 evacuate the equipment, pipelines and storage vessels before filling?",
        a: "Yes. The system can evacuate gas compartments, connecting pipelines and external storage vessels as part of the service process.",
      },
    ],
  },
  {
    slug: "lr391",
    model: "LR391",
    name: "High-capacity SF6 Gas Handling Unit",
    category: "sf6-recovery",
    tag: "Negative-pressure Recovery · High-Flow Evacuation",
    shortDescription:
      "Large-volume SF6 handling unit for 200–500 kg recovery, evacuation, storage and refilling.",
    cardImage: "/images/sf6/products/lr391/card.png",
    galleryImages: [
      "/images/sf6/products/lr391/gallery-2.png",
      "/images/sf6/products/lr391/gallery-1.jpg",
    ],
    pdfPath: "/downloads/products/lr391.pdf",
    keySpecs: [
      { value: "30 m³/h", label: "Oil-free Compressor" },
      { value: "31.3 m³/h", label: "Vacuum Compressor" },
      { value: "64 m³/h", label: "Vacuum Pump" },
      { value: "50 bar", label: "Output Pressure" },
    ],
    applications: [
      "Large-volume recovery, filtration, storage and refilling of SF6 during maintenance of large GIS and other gas-insulated equipment",
    ],
    specialFeatures: [
      "Handles approximately 200–500 kg of SF6 in a single operation for large-volume maintenance work",
      "30 m³/h oil-free compressor for primary SF6 recovery and transfer",
      "31.3 m³/h vacuum compressor for negative-pressure recovery down to 1 mbar",
      "Molecular-sieve filtration and drying during recovered-gas handling",
      "64 m³/h evacuation with vacuum monitoring, plus direct or pressure-assisted SF6 refilling",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LR391 High-Capacity SF6 Gas Handling Unit is designed for maintenance of large GIS and other gas-insulated equipment where large quantities of SF6 must be handled. It can handle approximately 200–500 kg of SF6 in a single operation and combines recovery, filtration, storage and refilling in one service unit.",
        ],
      },
      {
        heading: "Large-volume gas handling",
        paragraphs: [
          "During recovery, the 30 m³/h oil-free compressor transfers SF6 to an external storage tank or cylinder. A 31.3 m³/h vacuum compressor supports continued recovery under negative-pressure conditions, helping reduce the amount of residual SF6 remaining in the gas compartment.",
          "Recovered gas passes through molecular-sieve filtration and drying before storage or further handling.",
        ],
      },
      {
        heading: "Equipment return to service",
        paragraphs: [
          "Before refilling, gas compartments, connecting pipelines and storage vessels can be evacuated using the 64 m³/h vacuum system. After maintenance, SF6 can be returned to the equipment by direct or pressure-assisted filling, while vacuum and pressure indications allow technicians to monitor the main handling stages.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Oil-free Compressor", value: "30 m³/h" },
          { name: "Output Pressure", value: "50 bar" },
          { name: "Booster Speed", value: "5 m³/h" },
          { name: "Vacuum Pump", value: "64 m³/h, final vacuum: 0.1 mbar" },
          { name: "Vacuum Compressor", value: "31.3 m³/h, final vacuum: 1 mbar" },
          { name: "Filter", value: "Absorbs moisture, decomposition products and dust (≤1 μm)" },
          { name: "Storage Tank", value: "300 L" },
          { name: "Equipment Annual Leakage Rate", value: "≤1%" },
          { name: "Structure", value: "Semi-enclosed" },
          { name: "Power Supply", value: "3 phases, 5 cores, AC 380 V ±10%, 50 Hz" },
          { name: "Dimensions", value: "2,850 × 1,500 × 1,760 mm (L×W×H)" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is the LR391 suitable for my GIS maintenance job?",
        a: "The LR391 is intended for large GIS and other gas-insulated equipment where substantial quantities of SF6 must be handled during one maintenance operation. It is designed for jobs involving approximately 200–500 kg of SF6 per operation, where a smaller service unit may require repeated gas transfer or additional storage arrangements.",
      },
      {
        q: "Why does the LR391 use both a vacuum compressor and a vacuum pump?",
        a: "They perform different jobs. The 31.3 m³/h vacuum compressor supports continued SF6 recovery after the gas compartment enters negative pressure, down to approximately 1 mbar. The 64 m³/h vacuum pump is then used for equipment evacuation, with a final vacuum of 0.1 mbar, before refilling or return to service.",
      },
      {
        q: "What is the difference between recovery to 1 mbar and evacuation to 0.1 mbar?",
        a: "The 1 mbar level refers to the final stage of SF6 recovery, where the vacuum compressor removes more residual SF6 from the gas compartment. The 0.1 mbar level refers to subsequent evacuation of the equipment before filling. These are two different steps in the service process.",
      },
      {
        q: "Does the 50 bar output pressure mean the GIS is filled to 50 bar?",
        a: "No. 50 bar is the system's maximum output-pressure capability, not the required operating pressure of the GIS. The actual filling pressure must be set according to the equipment specification and the service procedure.",
      },
      {
        q: "When should I choose the LR391 instead of the LR151?",
        a: "Choose the LR391 when the job involves larger SF6 quantities and requires higher recovery and negative-pressure recovery capacity. The LR151 is more suited to medium-capacity maintenance and flexible external storage, while the LR391 is intended for larger GIS service operations and higher gas-handling demand.",
      },
    ],
  },

  // ================= SF6 TREATMENT =================
  {
    slug: "lt300j",
    model: "LT300J",
    name: "SF6 Recovery and Rectification System",
    category: "sf6-treatment",
    tag: "Dual-column Rectification · Reuse",
    shortDescription:
      "SF6 recovery and dual-column rectification system for deep gas purification and reuse.",
    cardImage: "/images/sf6/products/lt300j/card.png",
    galleryImages: [
      "/images/sf6/products/lt300j/gallery-2.png",
      "/images/sf6/products/lt300j/gallery-1.jpg",
    ],
    pdfPath: "/downloads/products/lt300j.pdf",
    keySpecs: [
      { value: "150 kg/h", label: "SF6 Recovery Speed" },
      { value: "≥99.9%", label: "Purified SF6 Purity" },
      { value: "≤10 Pa", label: "Ultimate Vacuum" },
      { value: "300 L", label: "Storage Tank" },
    ],
    applications: [
      "Recovery, rectification purification, evacuation and refilling of SF6 for equipment maintenance, gas reuse and centralized gas treatment",
    ],
    specialFeatures: [
      "Dual-column rectification for deeper purification of recovered SF6",
      "Molecular-sieve pretreatment reduces moisture, decomposition products and particles before rectification",
      "Oil-free compression with separate pipelines for SF6 recovery and refilling",
      "Independent evacuation of the gas-handling system and connected equipment with real-time vacuum monitoring",
      "PLC-controlled automatic operation with direct and pressure-assisted refilling",
    ],
    overviewSections: [
      {
        paragraphs: [
          "The LT300J Recovery and Rectification System is designed for applications where recovered SF6 requires more than basic filtration before reuse. After recovery and preliminary filtration, the gas can be further treated through a dual-column rectification process to improve gas quality before storage or refilling.",
          "Molecular-sieve treatment reduces moisture, decomposition products and particles before the gas enters the deeper purification stage. The dual-column arrangement supports continuous or repeated treatment according to the condition of the recovered SF6.",
        ],
      },
      {
        heading: "Integrated gas handling",
        paragraphs: [
          "Recovery, evacuation, purification and refilling are coordinated through a PLC-controlled operating system. Separate gas paths are provided for recovery and refilling, while vacuum conditions and transfer pressure can be monitored during operation.",
          "After treatment, SF6 can be transferred to storage or returned to the equipment by direct or compressor-assisted filling.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Power Supply", value: "3 phases, 5 cores, AC 380 V ±10%, 50 Hz" },
          { name: "Storage Tank", value: "300 L" },
          { name: "Vacuum Pump", value: "64 m³/h (max)" },
          { name: "Compressor", value: "38 m³/h" },
          { name: "Vacuum Compressor", value: "31.3 m³/h" },
          { name: "Ultimate Vacuum", value: "≤10 Pa" },
          { name: "Gas Cylinder Refilling Pressure", value: "< 3.5 MPa" },
          { name: "Recovery Speed", value: "150 kg/h" },
          { name: "Refilling Speed", value: "80 kg/h (gaseous state)" },
          { name: "Environment Temperature", value: "-10°C to +40°C" },
          { name: "Environment Humidity", value: "< 90% RH" },
          { name: "Annual Leakage Rate", value: "< 1%" },
          { name: "Dust Filtration Accuracy", value: "< 1 μm" },
          { name: "Dimensions", value: "2,400 × 1,400 × 2,150 mm (L×W×H)" },
          { name: "Weight", value: "1,800 kg" },
        ],
      },
    ],
    faqs: [
      {
        q: "What type of SF6 treatment is the LT300J designed for?",
        a: "The LT300J is designed for recovered SF6 that requires further purification before storage, refilling or reuse. In addition to recovery and basic filtration, it uses dual-column rectification for deeper gas treatment.",
      },
      {
        q: "How is the LT300J different from a standard SF6 gas handling unit?",
        a: "A standard gas handling unit mainly focuses on recovery, evacuation, filtration and refilling. The LT300J adds dual-column rectification, allowing recovered SF6 to receive deeper purification within the same system.",
      },
      {
        q: "What gas quality can the LT300J achieve after purification?",
        a: "The specified purification performance includes SF6 purity of ≥99.9%, moisture ≤40 ppmv, CF4 ≤0.01% and air ≤0.03%. Final reuse should still be based on the applicable gas-quality requirements.",
      },
      {
        q: "Is the LT300J suitable for repeated or centralized SF6 treatment work?",
        a: "Yes. With a recovery rate of 150 kg/h, a 300 L storage tank and integrated purification functions, the LT300J is suitable for maintenance and gas-treatment work where recovered SF6 needs to be processed regularly rather than simply recovered and stored.",
      },
      {
        q: "Can the purified SF6 be returned directly to the equipment?",
        a: "The LT300J can refill treated SF6 back into the equipment, but gas quality should be verified before return to service. Purification performance and the applicable gas-quality requirements should both be considered before reuse.",
      },
    ],
  },
  {
    slug: "lt101j",
    model: "LT101J",
    name: "Centralized SF6 Recovery and Treatment System",
    category: "sf6-treatment",
    tag: "Rectification · Quality Control",
    shortDescription:
      "Centralized treatment of recovered SF6 for deep purification, IEC 60480 quality verification and reuse preparation.",
    cardImage: "/images/sf6/products/lt101j/card.png",
    galleryImages: [
      "/images/sf6/products/lt101j/gallery-1.png",
      "/images/sf6/products/lt101j/gallery-2.png",
    ],
    pdfPath: "/downloads/products/lt101j.pdf",
    keySpecs: [
      { value: "80 kg/h", label: "Purification Rate" },
      { value: "60 t/year", label: "Annual Capacity" },
      { value: "IEC 60480", label: "Treated Gas Standard" },
      { value: "3 Sections", label: "Pre-treatment · Power · Purification" },
    ],
    applications: [
      "Centralized purification and treatment of recovered SF6 before storage, refilling or reuse",
      "Processing of recovered SF6 from substations, switchgear maintenance and other repeated gas-handling operations",
    ],
    specialFeatures: [
      "80 kg/h purification rate with an annual processing capacity of approximately 60 t",
      "Rectification and cryogenic separation for deep purification of recovered SF6",
      "Gas analysis before and after treatment to verify SF6 quality",
      "Separate pre-treatment, power and purification sections in a modular system",
      "PLC control with touchscreen operation and remote real-time monitoring",
    ],
    overviewSections: [
      {
        heading: "Centralized SF6 treatment",
        paragraphs: [
          "The LT101J Centralized SF6 Recovery and Treatment System is designed for facilities that process recovered SF6 from multiple maintenance operations. It combines pre-treatment, purification, gas analysis and storage preparation in one centralized system.",
          "With a purification rate of 80 kg/h and an annual processing capacity of approximately 60 t, the LT101J is suitable for repeated and large-volume SF6 treatment.",
        ],
      },
      {
        heading: "Purification and gas-quality verification",
        paragraphs: [
          "Recovered SF6 can be sampled and analyzed before treatment to determine its condition. The gas then passes through the required pre-treatment and purification stages, including rectification and cryogenic separation, to reduce contaminants and improve gas quality.",
          "After treatment, the SF6 can be analyzed again before storage, refilling or reuse. This allows operators to confirm the gas condition before it is returned to service.",
        ],
      },
      {
        heading: "Modular operation and control",
        paragraphs: [
          "The system is divided into separate pre-treatment, power and purification sections. Guide-rail-mounted modules provide easier access during commissioning, maintenance and servicing.",
          "The PLC control system provides touchscreen operation and remote real-time monitoring. Operators can view the main process parameters from one control interface during treatment.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Power Supply", value: "3 phases, 5 cores, AC 380 V ±10%, 50 Hz" },
          { name: "Power Consumption", value: "65 kW" },
          { name: "Ambient Temperature", value: "+10°C to +40°C" },
          { name: "Relative Humidity", value: "< 85% (no condensation)" },
          { name: "Compressor", value: "38 m³/h" },
          { name: "Vacuum Compressor", value: "31.3 m³/h" },
          { name: "Vacuum Pump", value: "64 m³/h" },
          { name: "Buffer Tank", value: "220 L" },
          { name: "Ultimate Vacuum", value: "≤10 Pa" },
          { name: "Gas Inlet Pressure", value: "< 0.6 MPa" },
          { name: "Cylinder Refilling Pressure", value: "≤3.5 MPa" },
          { name: "Filling Speed", value: "80 kg/h (Max)" },
          { name: "Annual Leakage Rate", value: "≤1%" },
          { name: "Quality of Treated Gas", value: "Meets new gas standard in IEC 60480" },
          {
            name: "Modular Dimensions",
            value:
              "2.29×1.56×2.4 m + 2.32×1.94×2.5 m + 2.31×1.91×2.4 m (distillation column up to 5.2 m)",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "When does centralized SF6 treatment make sense?",
        a: "The LT101J is suitable when recovered SF6 from multiple maintenance operations needs to be collected and processed regularly. It is intended for treatment centers and facilities where repeated or large-volume gas processing is more practical than treating each batch separately at the equipment site.",
      },
      {
        q: "Can the LT101J process SF6 recovered from different substations or maintenance jobs?",
        a: "Yes. The system is designed for repeated treatment of recovered SF6 from different maintenance and gas-handling operations. Each batch can be sampled and checked before treatment so that its condition is known before further processing.",
      },
      {
        q: "Can the gas be checked before and after purification?",
        a: "Yes. Gas analysis can be carried out before treatment to assess the recovered SF6 and again after purification to verify the treated gas before storage, refilling or reuse.",
      },
      {
        q: "Does every batch of recovered SF6 need the same treatment process?",
        a: "Not necessarily. The gas can be analyzed first, and the required pre-treatment and purification stages can then be selected according to its condition and the treatment requirement.",
      },
      {
        q: "How is the treatment process monitored and controlled?",
        a: "The LT101J uses PLC control with touchscreen operation and remote real-time monitoring. Operators can view the main process parameters from a centralized control interface during treatment.",
      },
    ],
  },
  {
    slug: "lt1001",
    model: "LT1001",
    name: "Mobile Integrated SF6 Service Workstation",
    category: "sf6-treatment",
    tag: "Full-process Handling · Remote Control",
    shortDescription:
      "Vehicle-mounted full-process SF6 handling, purification and analysis workstation for large GIS and GIL project sites.",
    cardImage: "/images/sf6/products/lt1001/card.png",
    galleryImages: [
      "/images/sf6/products/lt1001/gallery-1.png",
      "/images/sf6/products/lt1001/gallery-2.png",
    ],
    pdfPath: "/downloads/products/lt1001.pdf",
    keySpecs: [
      { value: "6 Storage Tanks", label: "1,600 L Centralized Storage" },
      { value: "500 m³/h", label: "Vacuum Pumping Speed" },
      { value: "150 kg/h", label: "Gas-Filling Speed" },
      { value: "Dual-Column", label: "On-site Rectification" },
    ],
    applications: [
      "Full-process SF6 handling for installation, commissioning and maintenance of large GIS and GIL projects",
      "Centralized on-site gas service where large SF6 quantities and multiple handling operations must be coordinated",
    ],
    specialFeatures: [
      "Full-process SF6 service capability integrated into one mobile workstation",
      "High-capacity recovery, high-speed evacuation and continuous high-flow filling for large project operations",
      "Six integrated storage tanks for centralized SF6 storage and controlled gas transfer",
      "Dual-column rectification and integrated gas analysis for on-site purification and gas-quality verification",
      "Digital control room with remote operation and real-time process monitoring",
    ],
    overviewSections: [
      {
        heading: "Mobile project deployment",
        paragraphs: [
          "The LT1001 Mobile Integrated SF6 Service Workstation brings a complete SF6 service capability directly to large GIS and GIL project sites. By integrating the main handling processes into one vehicle-mounted facility, it reduces the need to mobilize and coordinate multiple independent service units during installation, commissioning and maintenance.",
          "Dedicated operating sections allow recovery, evacuation, storage and filling activities to be organized within the same mobile platform.",
        ],
      },
      {
        heading: "Full-process gas management",
        paragraphs: [
          "Recovered SF6 can be collected in the integrated storage section and routed to the treatment area when further purification is required. Dual-column rectification is combined with gas-quality analysis, allowing treated SF6 to be evaluated before subsequent storage, refilling or reuse.",
          "A digital control system coordinates the main operating sections and provides local and remote access to process parameters. This centralized operating concept allows the LT1001 to function as a mobile SF6 service center rather than a collection of independent handling devices.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Recovery Speed", value: "60 m³/h" },
          { name: "Negative Pressure Recovery Speed", value: "160 m³/h" },
          { name: "Limited Pressure", value: "≤100 Pa" },
          { name: "Final Vacuum", value: "≤0.8 Pa" },
          { name: "Vacuum Pumping Speed", value: "500 m³/h" },
          { name: "Gas-Filling Speed", value: "150 kg/h" },
          { name: "Gas-Filling Pressure", value: "0.1–1.0 MPa" },
          { name: "Standard", value: "GB/T 12022" },
          { name: "Annual Leakage Rate", value: "≤1%" },
          { name: "Tank Volume", value: "1,600 L (6 storage tanks)" },
          { name: "Power Supply", value: "3 phases, 5 cores, AC 380 V ±10%, 50 Hz (70 kW)" },
        ],
      },
    ],
    faqs: [
      {
        q: "What type of project is the LT1001 designed for?",
        a: "The LT1001 is designed for large GIS and GIL installation, commissioning and maintenance projects where recovery, evacuation, storage, gas treatment and refilling must be coordinated on site.",
      },
      {
        q: "Why use a mobile SF6 workstation instead of several separate service units?",
        a: "The LT1001 brings the main SF6 handling functions into one vehicle-mounted platform. This reduces the need to transport, connect and coordinate several independent service units during large project work.",
      },
      {
        q: "Can recovery, purification, analysis and refilling be carried out on site?",
        a: "Yes. The workstation integrates SF6 recovery, evacuation, storage, purification, gas analysis and refilling functions for on-site service. Recovered gas can be routed to the treatment section when further purification is required.",
      },
      {
        q: "Can the recovered SF6 be checked before it is refilled or reused?",
        a: "Yes. Integrated gas analysis allows the SF6 condition to be checked after treatment and before subsequent storage, refilling or reuse. Final reuse should follow the applicable gas-quality requirements.",
      },
      {
        q: "How are the different SF6 handling processes monitored during a large project?",
        a: "The LT1001 uses a digital control system with local and remote access to operating parameters. This allows the main recovery, evacuation, storage, treatment and filling processes to be monitored from a centralized control interface.",
      },
    ],
  },
  {
    slug: "lt1000",
    model: "LT1000",
    name: "UHV GIS SF6 Gas Handling System",
    category: "sf6-treatment",
    tag: "Multi-cylinder Filling · Wireless Control",
    shortDescription:
      "Full-process SF6 handling system engineered specifically for 1000 kV UHV GIS installation and maintenance.",
    cardImage: "/images/sf6/products/lt1000/card.png",
    galleryImages: [
      "/images/sf6/products/lt1000/gallery-1.png",
      "/images/sf6/products/lt1000/gallery-2.png",
    ],
    pdfPath: "/downloads/products/lt1000.pdf",
    keySpecs: [
      { value: "1000 kV GIS", label: "Dedicated UHV Field Service" },
      { value: "2 × 4 Groups", label: "Alternating Cylinder Operation" },
      { value: "250 kg/h", label: "Refilling Rate (5–8 min / 50 kg)" },
      { value: "1.5 t Lift", label: "Integrated On-Site Lifting" },
    ],
    applications: [
      "On-site SF6 recovery, evacuation, liquid filling and gas transfer for installation and maintenance of 1000 kV UHV GIS",
    ],
    specialFeatures: [
      "Two four-cylinder groups with automatic cylinder tilting for continuous liquid SF6 filling",
      "Separate recovery and filling lines with filtration for moisture, oil and particles",
      "Electronic weighing and residual-gas recovery for controlled SF6 transfer",
      "Wireless linked control with real-time transmission of recovery, evacuation and filling data",
    ],
    overviewSections: [
      {
        heading: "UHV field gas handling",
        paragraphs: [
          "The LT1000 UHV GIS SF6 Gas Handling System is designed for installation and maintenance of 1000 kV GIS. It combines recovery, evacuation, liquid filling and cylinder handling for large-volume field operations.",
          "Two four-cylinder groups can be operated alternately, with automatic cylinder tilting for liquid SF6 transfer. Approximately 50 kg of SF6 can be transferred from a 40 L cylinder in about 5–8 minutes. Separate recovery and filling lines help reduce cross-contamination, while filtration removes moisture, oil and particles from the gas circuit.",
        ],
      },
      {
        heading: "Integrated control and field deployment",
        paragraphs: [
          "Electronic weighing monitors the amount of SF6 transferred during recovery and filling. A residual-gas recovery compressor helps reduce the gas remaining in cylinders after transfer.",
          "Wireless control links the main unit and auxiliary equipment and transmits recovery, evacuation and filling data in real time. Self-propelled drive, self-loading and unloading functions, and an integrated 1.5 t lifting system support equipment movement and tool handling on site.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          { name: "Recovery Rate", value: "120 m³/h" },
          { name: "Booster", value: "5 m³/h" },
          { name: "Vacuuming Rate", value: "17 m³/h" },
          { name: "Ultimate Vacuum", value: "≤10 Pa" },
          { name: "Storage Tank", value: "300 L, design pressure: 5 MPa" },
          { name: "Refilling Rate", value: "250 kg/h" },
          { name: "Annual Leakage Rate", value: "≤0.5%" },
          { name: "Dust Filter Accuracy", value: "< 1 μm" },
          { name: "Self Loading / Unloading Load", value: "8,000 kg" },
          { name: "Self Driving Distance", value: "3 km" },
          { name: "Lifting Load", value: "≤1,500 kg" },
          { name: "Dimensions", value: "4,850 × 1,800 × 2,700 mm (L×W×H)" },
        ],
      },
    ],
    faqs: [
      {
        q: "What type of project is the LT1000 designed for?",
        a: "The LT1000 is designed for on-site SF6 handling during installation and maintenance of 1000 kV UHV GIS. It is intended for projects where large gas volumes, continuous filling and coordinated field operations are required.",
      },
      {
        q: "Why use the LT1000 instead of a conventional SF6 gas handling unit?",
        a: "The LT1000 combines large-volume recovery, evacuation, liquid filling, cylinder handling and linked control in one field system. It is designed for UHV projects where several gas-handling operations need to be carried out efficiently at the same site.",
      },
      {
        q: "Can the LT1000 support continuous SF6 filling during large GIS projects?",
        a: "Yes. Two four-cylinder groups can be operated alternately, allowing one group to remain in service while the other is prepared for replacement. The system also supports liquid SF6 transfer for faster handling of larger gas quantities.",
      },
      {
        q: "Can the main unit and auxiliary equipment be monitored together?",
        a: "Yes. Wireless linked control connects the main unit with the auxiliary equipment and allows recovery, evacuation and filling data to be transmitted in real time. This helps operators monitor the main gas-handling activities from one control system.",
      },
      {
        q: "How does the LT1000 support deployment at a large project site?",
        a: "The system includes self-propelled movement, self-loading and unloading functions, together with an integrated 1.5 t lifting system for tools and auxiliary equipment. These functions reduce the amount of separate handling equipment required during site deployment.",
      },
    ],
  },

  // ================= KITTING & VALVES =================
  {
    slug: "lk-jfp",
    model: "LK JFP",
    name: "SF6 Filling and Pressure Control Set",
    category: "kitting-valves",
    tag: "Pressure Control · Clean Filling",
    shortDescription:
      "Controlled SF6 transfer set from gas cylinders to gas compartments for safe, clean field service.",
    cardImage: "/images/sf6/products/lk-jfp/card.png",
    galleryImages: [
      "/images/sf6/products/lk-jfp/gallery-1.png",
      "/images/sf6/products/lk-jfp/gallery-2.png",
    ],
    pdfPath: "/downloads/products/lk-jfp.pdf",
    keySpecs: [
      { value: "0–250 bar", label: "Cylinder Inlet Pressure" },
      { value: "0–10 bar", label: "Adjustable Filling Outlet" },
      { value: "DN20 / DN8", label: "Equipment Couplings" },
      { value: "5 m DN13", label: "Stainless-Steel Hose" },
    ],
    applications: [
      "Filling and refilling SF6 gas compartments from gas cylinders during installation and maintenance",
    ],
    specialFeatures: [
      "Pressure reducer for cylinder pressures up to 250 bar, with adjustable filling pressure from 0–10 bar",
      "Optional filter reduces particles and impurities entering the gas compartment during filling",
      "DN20 and DN8 couplings for connection to SF6-filled equipment",
      "5 m DN13 stainless-steel hose with W21.8 × 1/14\", CGA590 and G5/8 cylinder connector options",
    ],
    overviewSections: [
      {
        heading: "Controlled filling",
        paragraphs: [
          "The LK JFP SF6 Filling Set is used to transfer SF6 from gas cylinders to gas-insulated equipment. The pressure reducer lowers the cylinder pressure to the required filling pressure, adjustable from 0–10 bar.",
          "An optional filter can be installed in the filling line to reduce particles and impurities entering the equipment during gas transfer.",
        ],
      },
      {
        heading: "Flexible field connection",
        paragraphs: [
          "The filling set includes a 5 m DN13 stainless-steel hose with DN20 and DN8 equipment couplings. Cylinder connector options include W21.8 × 1/14\", CGA590 and G5/8 for different cylinder interfaces.",
        ],
      },
    ],
    specGroups: [
      {
        groupName: "Technical Specifications",
        rows: [
          {
            name: "Pressure Regulating Valve",
            value: "High-pressure range: 0–250 bar; Low-pressure range: 0–10 bar",
          },
          { name: "Refilling Couplings", value: "DN20 and DN8" },
          { name: "Bottle Connector Options", value: "W21.8 × 1/14\"; CGA590; G5/8\"" },
          { name: "Hose", value: "5 m long DN13 stainless-steel hose" },
        ],
      },
    ],
    faqs: [
      {
        q: "Will the LK JFP fit my SF6 cylinder and gas compartment?",
        a: "The LK JFP supports W21.8 × 1/14\", CGA590 and G5/8 cylinder connections, with DN20 and DN8 couplings on the equipment side. The cylinder valve and gas-compartment connection should be confirmed before selection to ensure the correct configuration.",
      },
      {
        q: "Can I adjust the filling pressure for different SF6 equipment?",
        a: "Yes. The pressure reducer accepts cylinder pressures up to 250 bar and allows the filling pressure to be adjusted from 0–10 bar according to the equipment requirement.",
      },
      {
        q: "When should I use the optional filter?",
        a: "The optional filter is useful when additional protection against particles and impurities is required during gas transfer. It is installed in the filling line before the SF6 enters the gas compartment.",
      },
      {
        q: "Can the LK JFP recover SF6 from the equipment?",
        a: "No. The LK JFP is intended for controlled filling and refilling from gas cylinders to gas compartments. SF6 recovery and evacuation require a dedicated gas handling unit.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): SF6Product | undefined {
  return sf6Products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoryId: ProductCategoryId): SF6Product[] {
  return sf6Products.filter((p) => p.category === categoryId);
}

export function getCategoryById(categoryId: ProductCategoryId): ProductCategory | undefined {
  return productCategories.find((c) => c.id === categoryId);
}
