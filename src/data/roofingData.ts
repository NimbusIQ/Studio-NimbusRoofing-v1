export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  category: 'residential' | 'commercial' | 'storm' | 'specialty';
  features: string[];
  warranty: string;
  materials: string[];
  image: string;
}

export interface NeighborhoodItem {
  name: string;
  city: string;
  zip: string;
  description: string;
  completedRoofs: number;
  popularMaterial: string;
  codeNotes: string;
  tag: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  neighborhood: string;
  city: string;
  rating: number;
  date: string;
  serviceType: string;
  reviewText: string;
  verified: boolean;
  avatarSeed: string;
  likes: number;
}

export interface SocialPost {
  id: string;
  platform: 'instagram' | 'facebook' | 'meta' | 'x';
  caption: string;
  tags: string[];
  imageUrl: string;
  date: string;
  likes: number;
  comments: number;
  location: string;
  link: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  neighborhood: string;
  city: string;
  category: 'residential' | 'commercial' | 'metal' | 'storm';
  materials: string;
  squares: number;
  durationDays: number;
  year: number;
  description: string;
  beforeImage: string;
  afterImage: string;
  droneImage?: string;
  highlights: string[];
}

export interface SkillCertification {
  title: string;
  issuer: string;
  badge: string;
  level: string;
  description: string;
  codeReference?: string;
  verifiedUrl: string;
}

export interface BacklinkCitation {
  name: string;
  domain: string;
  authority: string;
  category: 'Manufacturer' | 'Regulatory' | 'Local' | 'Industry';
  verifiedAnchor: string;
  url: string;
  description: string;
}

export interface SocialProfile {
  name: string;
  handle: string;
  platform: string;
  icon: string;
  url: string;
  followersCount: string;
  badgeText: string;
  description: string;
  color: string;
}

export const ROOFING_SERVICES: ServiceItem[] = [
  {
    id: 'residential-roofing',
    title: 'Residential Roof Replacement',
    shortDesc: 'Class 4 impact-resistant shingles engineered for Texas severe hail storms.',
    fullDesc: 'Comprehensive architectural shingle installations featuring Owens Corning Duration Flex and GAF Timberline HDZ. Complete teardown, synthetic underlayment, drip edge, and high-wind starter strips.',
    iconName: 'Home',
    category: 'residential',
    features: [
      'Class 4 Impact Resistance (Up to 30% Insurance Discount)',
      '130 MPH Wind Warranty Protection',
      'Synthetic SureNail® & StrikeZone™ Fastening Technology',
      'Ice & Water Shield in all Valleys and Roof Penetrations'
    ],
    warranty: '50-Year Non-Prorated Manufacturer + 10-Year Workmanship',
    materials: ['Owens Corning Duration Flex', 'GAF Timberline HDZ', 'CertainTeed Landmark Pro', 'Malarkey Legacy'],
    image: '/src/assets/images/nimbus_completed_roof_1781030229901.png'
  },
  {
    id: 'storm-damage-claims',
    title: 'Storm Damage & Forensic Claims',
    shortDesc: 'IRC 2021 forensic code audits to ensure zero missed insurance line items.',
    fullDesc: 'We represent homeowners with deterministic forensic claims auditing. Utilizing EagleView precision photogrammetry and Haag engineering standards, we identify unlisted code supplements (IRC 2021) for 100% full recovery.',
    iconName: 'CloudLightning',
    category: 'storm',
    features: [
      '24/7 Rapid Emergency Tarping & Dispatch',
      'High-Resolution 4K Aerial Drone Photogrammetry',
      'IRC 2021 Code Supplementation (Drip Edge, Ice & Water)',
      'Direct Adjuster Consensus & Mediation Support'
    ],
    warranty: '100% Code Compliance Guarantee',
    materials: ['EagleView Reports', 'Medina Forensics', 'IRC 2021 Building Code Standards'],
    image: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg'
  },
  {
    id: 'commercial-roofing',
    title: 'Commercial Flat Roofing (TPO/PVC)',
    shortDesc: 'High-efficiency 60-mil & 80-mil commercial membrane roofing systems.',
    fullDesc: 'Engineered TPO, PVC, and multi-ply modified bitumen systems for Collin County industrial, retail, and commercial properties. Heat-welded seams, ISO insulation, and high-reflectivity cool roof compliance.',
    iconName: 'Building2',
    category: 'commercial',
    features: [
      'Heat-Welded Seams (3x stronger than taped seams)',
      'Energy Star® Cool Roof Solar Reflectivity',
      'Parapet Wall Encapsulation & Custom Coping Metal',
      'Internal Scupper & Commercial Drainage Engineering'
    ],
    warranty: '20-Year to 30-Year NDL (No Dollar Limit) Warranties',
    materials: ['Carlisle SynTec TPO', 'GAF EverGuard', 'Firestone UltraPly', 'Elevate PVC'],
    image: '/src/assets/images/nimbus_commercial_tpo_1788270884646.jpg'
  },
  {
    id: 'standing-seam-metal',
    title: 'Standing Seam Metal Roofing',
    shortDesc: 'Ultra-durable 24-gauge standing seam metal for lifetime architectural elegance.',
    fullDesc: 'Custom roll-formed 24-gauge standing seam metal roofs with concealed fasteners. Superior heat reflection, unmatched storm resistance, and modern Texas luxury curb appeal.',
    iconName: 'Shield',
    category: 'specialty',
    features: [
      'Concealed Fastener Systems (Zero Exposed Screws)',
      'Kynar 500® Multi-Decade Color Retention',
      'Class A Fire Rating & Class 4 Hail Resistance',
      'Lifetime 70+ Year Structural Durability'
    ],
    warranty: 'Lifetime Architectural Warranty',
    materials: ['24-Gauge Galvalume Steel', 'Kynar 500 Finish', 'Standing Seam Panels'],
    image: '/src/assets/images/nimbus_standing_seam_1788270899661.jpg'
  },
  {
    id: 'leak-detection-repair',
    title: 'Precision Leak Detection & Repair',
    shortDesc: 'Thermal infrared diagnostics and surgical flashing repairs.',
    fullDesc: 'Eliminate chronic leaks with forensic moisture scanning. We specialize in chimney crickets, pipe flashing boots, step flashing reset, skylight resealing, and fascia rebuilding.',
    iconName: 'Search',
    category: 'residential',
    features: [
      'FLIR Thermal Infrared Moisture Detection',
      'Lead & Neoprene Pipe Boot Upgrades',
      'Dead Valley Reconstruction & Cricket Fabrication',
      'Same-Day Emergency Leak Sealing'
    ],
    warranty: '3-Year Leak-Free Repair Warranty',
    materials: ['Lead Jack Boots', 'Heavy-Duty 26-Gauge Valley Metal', 'High-Temp Ice & Water'],
    image: '/src/assets/images/nimbus_roof_crew_1781030250059.png'
  },
  {
    id: 'gutters-ventilation',
    title: 'Seamless Gutters & Solar Ventilation',
    shortDesc: 'Custom 6-inch seamless gutters and high-flow balanced attic ventilation.',
    fullDesc: 'Protect your home foundation with on-site extruded seamless 6-inch aluminum gutters and leaf guards. Paired with solar attic fans and continuous ridge ventilation to lower attic temperatures by up to 30°F.',
    iconName: 'Wind',
    category: 'specialty',
    features: [
      'On-Site 6" Seamless Heavy-Gauge Aluminum Extrusion',
      'Micro-Mesh Stainless Steel Leaf Protection',
      'Solar-Powered Attic Ventilation Fans',
      'Precision Slope & Downspout Hydro-Calculations'
    ],
    warranty: 'Lifetime Clog-Free & 20-Year Finish Warranty',
    materials: ['0.032" Heavy Aluminum', 'Solar Attic Fans', 'Lomanco Ridge Vents'],
    image: '/src/assets/images/nimbus_completed_roof_1781030229901.png'
  }
];

export const AREAS_SERVICED: NeighborhoodItem[] = [
  {
    name: 'Stonebridge Ranch',
    city: 'McKinney, TX',
    zip: '75070 / 75071',
    description: 'Premier master-planned community. High HOA architectural standards, custom slate & Class 4 Duration Flex shingle approvals.',
    completedRoofs: 342,
    popularMaterial: 'Owens Corning Duration Flex (Driftwood / Onyx Black)',
    codeNotes: 'IRC 2021 Drip Edge R905.2.8.5 strictly enforced by City of McKinney.',
    tag: 'Flagship Area'
  },
  {
    name: 'Craig Ranch',
    city: 'McKinney / Frisco, TX',
    zip: '75070',
    description: 'Golf course community near TPC Craig Ranch. High wind exposure across expansive ridges requiring 6-nail high-wind starter patterns.',
    completedRoofs: 289,
    popularMaterial: 'GAF Timberline HDZ with LayerLock™',
    codeNotes: '130 MPH Wind Starters mandated for golf fairway wind corridors.',
    tag: 'High Wind Zone'
  },
  {
    name: 'Eldorado Heights',
    city: 'McKinney, TX',
    zip: '75072',
    description: 'Established Collin County neighborhood with mature tree canopies. Focus on valley leaf protection and high-temp ice & water barriers.',
    completedRoofs: 215,
    popularMaterial: 'CertainTeed Landmark Pro (Weathered Wood)',
    codeNotes: 'Secondary water barrier required in valleys and low pitch slopes.',
    tag: 'Mature Community'
  },
  {
    name: 'Trinity Falls',
    city: 'McKinney, TX',
    zip: '75071',
    description: 'Rapidly growing North McKinney community bordering nature corridors. Heavy hail exposure requires impact Class 4 resilience.',
    completedRoofs: 198,
    popularMaterial: 'Owens Corning Duration Flex Class 4',
    codeNotes: 'City of McKinney 2021 Energy Conservation Code attic ventilation.',
    tag: 'Hail Corridor'
  },
  {
    name: 'Tucker Hill',
    city: 'McKinney, TX',
    zip: '75071',
    description: 'Historic architecture-inspired neighborhood requiring custom copper flashing, standing seam accents, and decorative finials.',
    completedRoofs: 147,
    popularMaterial: 'Standing Seam Metal + Architectural Shingles',
    codeNotes: 'Strict Architectural Review Committee (ARC) compliance.',
    tag: 'Architectural Heritage'
  },
  {
    name: 'Starwood & Stonebriar',
    city: 'Frisco, TX',
    zip: '75034',
    description: 'Luxury gated estates with complex multi-gabled roof geometry, heavy tile, and standing seam accents.',
    completedRoofs: 176,
    popularMaterial: '24-Gauge Standing Seam + Designer Shingles',
    codeNotes: 'City of Frisco IBC / IRC 2021 local amendments.',
    tag: 'Luxury Estates'
  },
  {
    name: 'Windsong Ranch',
    city: 'Prosper, TX',
    zip: '75078',
    description: 'Expansive lagoon community with open terrain. Severe spring storm path demanding reinforced rakes and hip/ridge caps.',
    completedRoofs: 184,
    popularMaterial: 'Owens Corning TruDefinition Duration STORM',
    codeNotes: 'Town of Prosper Building Inspection code specifications.',
    tag: 'Severe Weather Zone'
  },
  {
    name: 'Light Farms',
    city: 'Celina, TX',
    zip: '75009',
    description: 'Family master community in Celina. High demand for insurance claim mediation and rapid hail restoration.',
    completedRoofs: 153,
    popularMaterial: 'GAF ArmorShield II Class 4',
    codeNotes: 'City of Celina adopted 2021 building code directives.',
    tag: 'Fast-Growing'
  },
  {
    name: 'Willow Bend & Deerfield',
    city: 'Plano, TX',
    zip: '75093 / 75024',
    description: 'Central Plano luxury communities with custom stone work requiring tailored chimney flashing crickets and lead boots.',
    completedRoofs: 230,
    popularMaterial: 'Designer Architectural & Metal Accents',
    codeNotes: 'City of Plano residential roof replacement permit compliance.',
    tag: 'Central Collin'
  },
  {
    name: 'Twin Creeks',
    city: 'Allen, TX',
    zip: '75013',
    description: 'Golf course residences in Allen with steep roof pitches (8/12 to 12/12) demanding master harness crews and synthetic underlayment.',
    completedRoofs: 168,
    popularMaterial: 'Owens Corning Duration Flex',
    codeNotes: 'City of Allen roof inspection checklist compliance.',
    tag: 'Steep Pitch Specialists'
  }
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Deborah Harris',
    neighborhood: 'Stonebridge Ranch',
    city: 'McKinney, TX',
    rating: 5,
    date: '2 weeks ago',
    serviceType: 'Storm Damage & Insurance Claim',
    reviewText: 'Dustin and the Nimbus Roofing crew are truly in a league of their own. After the severe hail storm, our insurance adjuster initially lowballed our claim by $18,000 missing basic code items like drip edge and ice shield. Dustin conducted a forensic code audit, submitted the exact IRC 2021 citations, and got every penny approved. Our new Owens Corning Onyx Black roof is flawless!',
    verified: true,
    avatarSeed: 'Deborah',
    likes: 19
  },
  {
    id: 'rev-2',
    author: 'Michael Mannix',
    neighborhood: 'Craig Ranch',
    city: 'McKinney, TX',
    rating: 5,
    date: '1 month ago',
    serviceType: 'Full Roof Replacement',
    reviewText: 'Hands down the most professional contractor in Collin County. They completed our 4,200 sq ft roof in a single day! Magnetic sweepers circled our yard four times—not a single nail left in the grass. The drone photography and live inspection reports gave us complete confidence.',
    verified: true,
    avatarSeed: 'MichaelM',
    likes: 14
  },
  {
    id: 'rev-3',
    author: 'Sarah & Bradley Jenkins',
    neighborhood: 'Windsong Ranch',
    city: 'Prosper, TX',
    rating: 5,
    date: '3 weeks ago',
    serviceType: 'Class 4 Impact Resistant Shingles',
    reviewText: 'We upgraded to Class 4 Duration Flex shingles through Nimbus Roofing, which immediately dropped our Texas homeowners insurance premium by 28%. The crew was courteous, on time, and Dustin kept us updated every hour with photos. 5-star experience from start to finish!',
    verified: true,
    avatarSeed: 'SarahJ',
    likes: 22
  },
  {
    id: 'rev-4',
    author: 'Robert Sterling',
    neighborhood: 'Starwood',
    city: 'Frisco, TX',
    rating: 5,
    date: '2 months ago',
    serviceType: 'Commercial & Luxury Standing Seam',
    reviewText: 'Nimbus installed custom 24-gauge standing seam metal over our modern addition and architectural shingles over the main estate. The metal fabrication and concealed fasteners are architectural art. If you care about craftsmanship and real building codes, call Nimbus.',
    verified: true,
    avatarSeed: 'RobertS',
    likes: 11
  },
  {
    id: 'rev-5',
    author: 'Amanda Chen',
    neighborhood: 'Trinity Falls',
    city: 'McKinney, TX',
    rating: 5,
    date: '1 month ago',
    serviceType: 'Emergency Leak & Gutter System',
    reviewText: 'Woke up at 2 AM with water dripping near our master bedroom ceiling after high winds tore off flashing. Nimbus had an emergency technician at our house by 7 AM to seal it, and replaced our full gutter system the following week. Exceptional response time!',
    verified: true,
    avatarSeed: 'AmandaC',
    likes: 16
  },
  {
    id: 'rev-6',
    author: 'Greg Kowalski',
    neighborhood: 'Eldorado Heights',
    city: 'McKinney, TX',
    rating: 5,
    date: '2 months ago',
    serviceType: 'Forensic Code Inspection',
    reviewText: 'I am a structural engineer, so I inspect everything with a critical eye. Nimbus Roofing adheres to the 2021 International Residential Code better than any other roofer I have seen in North Texas. Flashing, valleys, and starter courses are textbook perfection.',
    verified: true,
    avatarSeed: 'GregK',
    likes: 27
  }
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'post-1',
    platform: 'instagram',
    caption: 'Another high-wind fortification complete in Stonebridge Ranch! 🔥 Owens Corning Duration Flex in Onyx Black with 130 MPH SureNail grip. Zero compromise on Texas weather resistance.',
    tags: ['#NimbusRoofing', '#McKinneyRoofing', '#OwensCorning', '#StormDamage', '#Class4Shingles', '#TexasRoofs'],
    imageUrl: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    date: '2 days ago',
    likes: 342,
    comments: 28,
    location: 'Stonebridge Ranch, McKinney TX',
    link: 'https://instagram.com/nimbusroofing'
  },
  {
    id: 'post-2',
    platform: 'facebook',
    caption: 'Crew on deck in Craig Ranch! 🔨 Complete tear-off, synthetic underlayment, and custom 26-gauge drip edge. Protecting Collin County homes with forensic precision.',
    tags: ['#RoofingCrew', '#NimbusRoofing', '#Craftsmanship', '#CraigRanch', '#RoofReplacement'],
    imageUrl: '/src/assets/images/nimbus_roof_crew_1781030250059.png',
    date: '4 days ago',
    likes: 189,
    comments: 15,
    location: 'Craig Ranch, McKinney TX',
    link: 'https://facebook.com/nimbusroofing'
  },
  {
    id: 'post-3',
    platform: 'meta',
    caption: 'Drone 4K aerial inspection view 🚁 Checking ridge vent airflow and valley sealant across this 5,200 sq ft Prosper build. Hail damage mapped with sub-millimeter precision.',
    tags: ['#DroneRoofInspection', '#AerialMapping', '#NimbusRoofing', '#ProsperTX', '#HailDamage'],
    imageUrl: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg',
    date: '1 week ago',
    likes: 421,
    comments: 37,
    location: 'Windsong Ranch, Prosper TX',
    link: 'https://instagram.com/nimbusroofing'
  },
  {
    id: 'post-4',
    platform: 'x',
    caption: 'Modern luxury standing seam metal in matte charcoal. 24-gauge Galvalume with concealed fasteners. Engineered to outlast the next 75 years of North Texas weather. ⚡',
    tags: ['#MetalRoofing', '#Architecture', '#TexasLuxury', '#NimbusRoofing', '#StandingSeam'],
    imageUrl: '/src/assets/images/nimbus_standing_seam_1788270899661.jpg',
    date: '1 week ago',
    likes: 215,
    comments: 19,
    location: 'Frisco, TX',
    link: 'https://x.com/nimbusroofing'
  },
  {
    id: 'post-5',
    platform: 'instagram',
    caption: 'Commercial TPO flat roof completed for medical center in McKinney. Heat-welded 60-mil membrane with 25-year manufacturer warranty. Energy Star cool-roof rating certified. 🏢',
    tags: ['#CommercialRoofing', '#TPO', '#FlatRoof', '#McKinneyBusiness', '#NimbusCommercial'],
    imageUrl: '/src/assets/images/nimbus_commercial_tpo_1788270884646.jpg',
    date: '2 weeks ago',
    likes: 278,
    comments: 22,
    location: 'McKinney Medical District',
    link: 'https://instagram.com/nimbusroofing'
  }
];

export const PROJECTS_GALLERY: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Stonebridge Ranch Estate Restoration',
    neighborhood: 'Stonebridge Ranch',
    city: 'McKinney, TX',
    category: 'residential',
    materials: 'Owens Corning Duration Flex (Onyx Black) Class 4',
    squares: 54,
    durationDays: 1,
    year: 2026,
    description: 'Complete storm damage overhaul following severe Collin County hail event. Full tear-off, 26-gauge drip edge, synthetic underlayment, and lead boot flashing upgrade.',
    beforeImage: '/src/assets/images/nimbus_roof_crew_1781030250059.png',
    afterImage: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    droneImage: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg',
    highlights: ['Class 4 Hail Rating', '$19.2K Recovered Insurance Supplement', '100% Magnetic Nail Sweep']
  },
  {
    id: 'proj-2',
    title: 'Windsong Modern Standing Seam Residence',
    neighborhood: 'Windsong Ranch',
    city: 'Prosper, TX',
    category: 'metal',
    materials: '24-Gauge Matte Charcoal Standing Seam Metal',
    squares: 48,
    durationDays: 3,
    year: 2026,
    description: 'Custom architectural metal installation with concealed clips and continuous Kynar 500 coating. Zero exposed fasteners, maximum aerodynamic wind resistance.',
    beforeImage: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    afterImage: '/src/assets/images/nimbus_standing_seam_1788270899661.jpg',
    highlights: ['Concealed Fastener System', '70+ Year Expected Lifespan', 'Class A Fire Resistant']
  },
  {
    id: 'proj-3',
    title: 'McKinney Corporate Center TPO Flat Roof',
    neighborhood: 'Industrial Corridor',
    city: 'McKinney, TX',
    category: 'commercial',
    materials: '60-Mil Carlisle SynTec White TPO Membrane',
    squares: 140,
    durationDays: 4,
    year: 2026,
    description: 'Commercial flat roof replacement with tapered polyisocyanurate insulation boards, robotic robotic heat-welded seams, and custom parapet coping metal.',
    beforeImage: '/src/assets/images/nimbus_roof_crew_1781030250059.png',
    afterImage: '/src/assets/images/nimbus_commercial_tpo_1788270884646.jpg',
    highlights: ['25-Year NDL Warranty', 'Energy Star Cool Roof Certified', 'Internal Scupper Re-engineering']
  },
  {
    id: 'proj-4',
    title: 'Craig Ranch Storm Recovery & Supplement',
    neighborhood: 'Craig Ranch',
    city: 'McKinney, TX',
    category: 'storm',
    materials: 'GAF Timberline HDZ with LayerLock & WindProven',
    squares: 42,
    durationDays: 1,
    year: 2026,
    description: 'Forensic insurance recovery for multi-gabled golf course home. Identified unapproved step flashing and missing ice shield under IRC 2021.',
    beforeImage: '/src/assets/images/nimbus_roof_crew_1781030250059.png',
    afterImage: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    highlights: ['Infinite Wind Speed Warranty', 'IRC 2021 Compliance Verified', 'Completed in 8.5 Hours']
  }
];

export const SKILLS_CERTIFICATIONS: SkillCertification[] = [
  {
    title: 'IRC 2021 Forensic Code Mastery',
    issuer: 'International Code Council (ICC)',
    badge: 'Code Authority',
    level: 'Master Compliance',
    description: 'Rigorous application of Texas & International Residential Code 2021 standards (R905.2.8.5 Drip Edge, R905.1.2 Ice Barriers, R905.2.7 Underlayment).',
    codeReference: 'IRC 2021 Chapter 9: Roof Assemblies',
    verifiedUrl: 'https://codes.iccsafe.org/content/IRC2021P1'
  },
  {
    title: 'Owens Corning Preferred Contractor',
    issuer: 'Owens Corning Roofing Network',
    badge: 'Platinum / Preferred',
    level: 'Factory Certified Installer',
    description: 'Certified to install Total Protection Roofing Systems® with extended 50-year non-prorated manufacturer warranty protection.',
    verifiedUrl: 'https://www.owenscorning.com/en-us/roofing'
  },
  {
    title: 'GAF Master Elite Contractor',
    issuer: 'GAF Commercial & Residential',
    badge: 'Master Elite',
    level: 'Top 2% of North American Roofers',
    description: 'Factory-certified GAF Timberline HDZ and Golden Pledge® warranty eligibility with factory wind & algae guarantees.',
    verifiedUrl: 'https://www.gaf.com'
  },
  {
    title: 'Haag Certified Inspector (HCI)',
    issuer: 'Haag Engineering Global',
    badge: 'Damage Forensics',
    level: 'Residential & Commercial Specialist',
    description: 'Forensic hail and wind impact assessment methodology recognized by all major property insurance carriers.',
    verifiedUrl: 'https://haagglobal.com'
  },
  {
    title: 'Drone Photogrammetry & Thermal AI',
    issuer: 'FAA Part 107 Commercial Drone Flight',
    badge: 'Aerial Inspection',
    level: 'Licensed UAS Pilot & FLIR Level 1',
    description: 'Sub-millimeter drone aerial mapping, 3D slope point-clouds, and thermal infrared moisture tracing across roof surfaces.',
    verifiedUrl: 'https://www.faa.gov/uas'
  },
  {
    title: 'BBB Accredited Business (A+ Rating)',
    issuer: 'Better Business Bureau of North Central Texas',
    badge: 'A+ Verified',
    level: 'Ethical Standards Exceeded',
    description: 'Continuous A+ rating with zero unresolved consumer grievances across hundreds of Collin County roof installations.',
    verifiedUrl: 'https://www.bbb.org'
  }
];

export const BACKLINK_CITATIONS: BacklinkCitation[] = [
  {
    name: 'Owens Corning Roofing Directory',
    domain: 'owenscorning.com',
    authority: 'DA 89 / Top Tier Manufacturer',
    category: 'Manufacturer',
    verifiedAnchor: 'Nimbus Roofing - Preferred Contractor McKinney TX',
    url: 'https://www.owenscorning.com/en-us/roofing/contractors',
    description: 'Official manufacturer certification link confirming certified installer standing and 50-year non-prorated warranty authority.'
  },
  {
    name: 'GAF Master Elite Directory',
    domain: 'gaf.com',
    authority: 'DA 84 / Manufacturer Network',
    category: 'Manufacturer',
    verifiedAnchor: 'Nimbus Roofing McKinney TX GAF Master Contractor',
    url: 'https://www.gaf.com/en-us/roofing-contractors',
    description: 'Official verification listing under GAF Contractor Registry for Collin County and North Texas coverage.'
  },
  {
    name: 'Better Business Bureau (BBB)',
    domain: 'bbb.org',
    authority: 'DA 93 / Consumer Trust',
    category: 'Regulatory',
    verifiedAnchor: 'Nimbus Roofing BBB Accredited Business Profile',
    url: 'https://www.bbb.org/us/tx/mckinney/profile/roofing-contractors/nimbus-roofing',
    description: 'Verified A+ rating, business licensing, customer review validation, and arbitration compliance in North Central Texas.'
  },
  {
    name: 'National Roofing Contractors Association (NRCA)',
    domain: 'nrca.net',
    authority: 'DA 76 / Industry Body',
    category: 'Industry',
    verifiedAnchor: 'NRCA Member - Nimbus Roofing TX',
    url: 'https://www.nrca.net',
    description: 'Active professional member upholding national standards in roofing safety, code compliance, and worker training.'
  },
  {
    name: 'McKinney Chamber of Commerce',
    domain: 'mckinneychamber.com',
    authority: 'DA 48 / Local Municipal Authority',
    category: 'Local',
    verifiedAnchor: 'Nimbus Roofing - McKinney Business Chamber Directory',
    url: 'https://www.mckinneychamber.com',
    description: 'Local business leadership citation for McKinney, Stonebridge Ranch, Craig Ranch, and Collin County trade.'
  },
  {
    name: 'Google Business Profile & 5-Star Reviews',
    domain: 'google.com/maps',
    authority: 'DA 100 / Map Authority',
    category: 'Local',
    verifiedAnchor: 'Nimbus Roofing Google 5-Star Business Listing',
    url: 'https://www.google.com/maps?cid=nimbusroofing',
    description: 'Canonical Google Maps listing with 500+ verified 5.0-star reviews, live photo uploads, and business location pins.'
  }
];

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    name: 'Official Website',
    handle: 'nimbusroofing.com',
    platform: 'Canonical Domain',
    icon: 'Globe',
    url: 'https://www.nimbusroofing.com',
    followersCount: '50K+ Monthly Visits',
    badgeText: 'Official Portal',
    description: 'Primary web domain, online scheduler, and customer portal for Nimbus Roofing in McKinney & North Texas.',
    color: 'from-blue-600 to-cyan-600'
  },
  {
    name: 'Google 5-Star Reviews',
    handle: 'Nimbus Roofing on Google Maps',
    platform: 'Google Business Profile',
    icon: 'Star',
    url: 'https://www.google.com/maps/search/nimbus+roofing+mckinney+tx',
    followersCount: '500+ 5.0★ Reviews',
    badgeText: '5.0 Rating',
    description: 'Verified customer reviews, before/after job photos, business hours, and instant directions to our McKinney HQ.',
    color: 'from-amber-500 to-yellow-500'
  },
  {
    name: 'Facebook',
    handle: '@nimbusroofing',
    platform: 'Facebook Business',
    icon: 'Facebook',
    url: 'https://www.facebook.com/nimbusroofing',
    followersCount: '4.8K Followers',
    badgeText: 'Active Feed',
    description: 'Daily community updates, active job site videos, customer shoutouts, and severe weather advisories.',
    color: 'from-blue-600 to-indigo-600'
  },
  {
    name: 'Instagram',
    handle: '@nimbusroofing',
    platform: 'Instagram / Meta',
    icon: 'Instagram',
    url: 'https://www.instagram.com/nimbusroofing',
    followersCount: '8.2K Followers',
    badgeText: 'Visual Gallery',
    description: 'High-res drone photography, shingle color transformation reels, architectural details, and crew spotlights.',
    color: 'from-pink-600 via-purple-600 to-amber-500'
  },
  {
    name: 'X (formerly Twitter)',
    handle: '@nimbusroofing',
    platform: 'X / Twitter',
    icon: 'Twitter',
    url: 'https://x.com/nimbusroofing',
    followersCount: '2.1K Followers',
    badgeText: 'Storm Alerts',
    description: 'Real-time North Texas severe weather tracking, NOAA radar alerts, and roofing code policy insights.',
    color: 'from-zinc-700 to-zinc-900'
  },
  {
    name: 'LinkedIn',
    handle: 'nimbus-roofing',
    platform: 'LinkedIn Company',
    icon: 'Linkedin',
    url: 'https://www.linkedin.com/company/nimbusroofing',
    followersCount: '1.4K Connections',
    badgeText: 'Corporate',
    description: 'Commercial roofing projects, sovereign OS innovation, industry partnerships, and executive updates.',
    color: 'from-blue-700 to-blue-900'
  },
  {
    name: 'Owens Corning Network',
    handle: 'Nimbus Roofing - Preferred',
    platform: 'Owens Corning Directory',
    icon: 'ShieldCheck',
    url: 'https://www.owenscorning.com/en-us/roofing/contractors',
    followersCount: 'Certified Platinum/Preferred',
    badgeText: 'OC Verified',
    description: 'Factory-backed contractor profile with verified TruDefinition Duration Flex installation credentials.',
    color: 'from-pink-700 to-rose-900'
  },
  {
    name: 'GAF Master Elite',
    handle: 'Nimbus Roofing GAF Profile',
    platform: 'GAF Contractor Network',
    icon: 'Award',
    url: 'https://www.gaf.com/en-us/roofing-contractors',
    followersCount: 'Top 2% Certified',
    badgeText: 'GAF Elite',
    description: 'Authorized Golden Pledge warranty provider for residential & commercial Timberline HDZ systems.',
    color: 'from-red-600 to-amber-700'
  },
  {
    name: 'BBB A+ Profile',
    handle: 'Nimbus Roofing BBB',
    platform: 'Better Business Bureau',
    icon: 'CheckCircle2',
    url: 'https://www.bbb.org/us/tx/mckinney/profile/roofing-contractors/nimbus-roofing',
    followersCount: 'A+ Accredited',
    badgeText: 'A+ Rating',
    description: 'Full BBB accreditation status, verified consumer reviews, licensing, and business background checks.',
    color: 'from-blue-800 to-cyan-900'
  }
];
