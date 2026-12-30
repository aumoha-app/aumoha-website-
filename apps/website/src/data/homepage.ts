export type NavServiceLink = {
  id: string;
  label: string;
  summary: string;
  href: string;
};

export type CityAvailabilityOption = {
  id: string;
  label: string;
  status: string;
  summary: string;
  availableLayers: string[];
};

export type EcosystemExperience = {
  id: "rescue" | "veterinary" | "experts" | "grooming" | "marketplace";
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  workflowSteps: { label: string; detail: string }[];
  boundaryLabel: string;
  availabilityNote: string;
  ctaLabel: string;
};

export type JourneyStage = {
  step: string;
  title: string;
  summary: string;
  participants: string;
  handoffDetail: string;
};

export type MohallaPillar = {
  number: string;
  title: string;
  summary: string;
};

export type PartnerRoleDetail = {
  id: string;
  name: string;
  scope: string;
  verificationFocus: string;
  activationNote: string;
};

export type PartnerRoleGroup = {
  id: string;
  group: string;
  roles: PartnerRoleDetail[];
};

export const NAV_SERVICES: NavServiceLink[] = [
  {
    id: "rescue",
    label: "Rescue & SOS",
    summary: "Report and coordinate local help for animals in distress",
    href: "#services",
  },
  {
    id: "veterinary",
    label: "Veterinary Care",
    summary: "Scheduled online tele-consultations and clinic visits",
    href: "#services",
  },
  {
    id: "experts",
    label: "Expert Support",
    summary: "Behaviourists, nutritionists, trainers and recovery guidance",
    href: "#services",
  },
  {
    id: "grooming",
    label: "Grooming & Everyday Care",
    summary: "Humane hygiene, supervised boarding and local walks",
    href: "#services",
  },
  {
    id: "marketplace",
    label: "Care Essentials",
    summary: "Curated daily nutrition and comfort essentials at pilot",
    href: "#services",
  },
];

export const CITY_AVAILABILITY_OPTIONS: CityAvailabilityOption[] = [
  {
    id: "rourkela",
    label: "Rourkela (Pilot Launch)",
    status: "Controlled pilot onboarding",
    summary:
      "Services and community rescue workflows activate layer-by-layer only where verified local veterinarians, caregivers, and coordinators are staffed.",
    availableLayers: [
      "Rescue coordination",
      "Vet consultations",
      "Partner applications",
    ],
  },
  {
    id: "other-cities",
    label: "Other Indian Cities",
    status: "Partner intake open · Public discovery gated",
    summary:
      "Outside active pilot cities, AuMoha does not publish unstaffed service slots or promise emergency response. Local vets, NGOs, and caregivers may still apply to join.",
    availableLayers: [
      "Partner onboarding applications",
      "Community interest",
      "Educational guidance",
    ],
  },
];

export const TRUST_PRINCIPLES = [
  {
    title: "Verified Partners Only",
    detail:
      "Every clinician, caregiver, and NGO undergoes manual credential review before any public listing activates.",
  },
  {
    title: "Honest SOS Boundaries",
    detail:
      "Structured local coordination without false promises of guaranteed dispatch everywhere.",
  },
  {
    title: "Full-Continuum Care",
    detail:
      "Rescue hand-offs, clinical notes, and daily routines stay connected across an animal's life.",
  },
] as const;

export const ECOSYSTEM_EXPERIENCES: EcosystemExperience[] = [
  {
    id: "rescue",
    shortLabel: "Rescue & SOS",
    eyebrow: "Rescue · Community Coordination",
    title: "Document an animal in distress so local helpers can act faster.",
    summary:
      "Capture exact locality context, photos, and visible urgency so nearby volunteers, feeders, and partner NGOs can coordinate calmly without fragmented group-chat guesswork.",
    highlights: [
      "Structured severity notes, landmark context, and photo intake",
      "Shared case timeline for acknowledged responders and NGOs",
      "Transparent limitations when no local responder is available",
    ],
    workflowSteps: [
      {
        label: "Report context",
        detail: "Location pin, photo, and visible condition captured clearly",
      },
      {
        label: "Local coordination",
        detail: "Shared with active neighbourhood responders in pilot zones",
      },
      {
        label: "Treatment hand-off",
        detail: "Links into veterinary evaluation and recovery follow-up",
      },
    ],
    boundaryLabel: "Community-coordinated · Not an automated ambulance fleet",
    availabilityNote:
      "Active where verified local coordinators and partner NGOs participate.",
    ctaLabel: "See how SOS flows in the app",
  },
  {
    id: "veterinary",
    shortLabel: "Veterinary Care",
    eyebrow: "Clinical Care · Online & In-Clinic",
    title: "Calm veterinary guidance built around your animal's history.",
    summary:
      "Schedule video consultations or in-clinic visits with reviewed veterinarians, keeping pet profiles, prescriptions, and clinical follow-ups organized in one place.",
    highlights: [
      "Video guidance for triage, nutrition questions, and follow-ups",
      "In-clinic appointments where verified practices operate",
      "Authoritative slot availability — never unverified demo schedules",
    ],
    workflowSteps: [
      {
        label: "Share pet context",
        detail: "Select your animal profile and concern before the session",
      },
      {
        label: "Consult or visit",
        detail:
          "Meet with a credential-verified veterinarian at confirmed hours",
      },
      {
        label: "Continue recovery",
        detail: "Follow-up notes stay accessible inside your workspace",
      },
    ],
    boundaryLabel: "Qualified clinical review · No AI medical diagnoses",
    availabilityNote:
      "Core launch pillar; live booking opens city-by-city with approved clinics.",
    ctaLabel: "Access vet care in the app",
  },
  {
    id: "experts",
    shortLabel: "Expert Support",
    eyebrow: "Specialist Guidance · Holistic Care",
    title: "Thoughtful support for behaviour, nutrition, and recovery.",
    summary:
      "Work alongside reviewed pet nutritionists, positive-reinforcement trainers, behaviourists, and rehabilitation specialists for every life stage.",
    highlights: [
      "Clearly scoped guidance kept distinct from veterinary medicine",
      "Support for rescued street dogs adjusting to home or shelter life",
      "Structured plans tailored to temperament, age, and diet",
    ],
    workflowSteps: [
      {
        label: "Identify the need",
        detail: "Nutrition, anxiety, socialization, or post-injury rehab",
      },
      {
        label: "Guided sessions",
        detail: "Practical milestones built around calm handling",
      },
      {
        label: "Track progress",
        detail: "Shared notes across family caregivers and clinics",
      },
    ],
    boundaryLabel:
      "Complementary care · Clearly separated from clinical medicine",
    availabilityNote:
      "Expanding progressively as regional specialists pass credential verification.",
    ctaLabel: "Explore specialist support",
  },
  {
    id: "grooming",
    shortLabel: "Grooming & Daily Care",
    eyebrow: "Everyday Care · Grooming, Boarding & Walking",
    title: "Low-stress daily routines anchored in hygiene and trust.",
    summary:
      "Discover clear handling expectations, sanitation protocols, and caregiver capacity disclosures across coat care, supervised boarding, and neighbourhood walks.",
    highlights: [
      "Humane, patient handling standards without rush grooming",
      "Explicit boarding capacity limits and daily routine clarity",
      "Verified caregiver identity before any public profile goes live",
    ],
    workflowSteps: [
      {
        label: "Review scope",
        detail: "Check handling standards, capacity limits, and locality fit",
      },
      {
        label: "Confirmed booking",
        detail: "Scheduled directly around verified caregiver availability",
      },
      {
        label: "Routine continuity",
        detail: "Notes carry forward for sensitivities, diet, and comfort",
      },
    ],
    boundaryLabel: "Published only where reviewed local caregivers operate",
    availabilityNote:
      "Curated neighbourhood rollout; unstaffed slots are never fabricated.",
    ctaLabel: "Open everyday care",
  },
  {
    id: "marketplace",
    shortLabel: "Care Essentials",
    eyebrow: "Essentials · Curated Categories",
    title: "Thoughtfully curated food, enrichment, and recovery supplies.",
    summary:
      "Seller onboarding establishes accountable fulfilment and product clarity first — commerce launches only once reviewed regional inventory and settlement controls are ready.",
    highlights: [
      "Nutritious staples, gentle grooming aids, and calming enrichment",
      "Zero unverified efficacy claims or cluttered coupon banners",
      "Full checkout and payouts launch only after commerce approval",
    ],
    workflowSteps: [
      {
        label: "Seller vetting",
        detail: "Fulfilment and product category review during onboarding",
      },
      {
        label: "Category curation",
        detail: "Essentials grouped by everyday pet and recovery needs",
      },
      {
        label: "Controlled rollout",
        detail:
          "Public ordering opens only when delivery operations are active",
      },
    ],
    boundaryLabel:
      "Seller onboarding active · Public checkout opens in pilot Phase 2",
    availabilityNote:
      "No simulated cart or fake stock on the public website prior to launch.",
    ctaLabel: "Review app & partner path",
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: "01",
    title: "Report",
    summary:
      "Share an animal's locality, photograph, and visible condition so helpers understand the situation before setting out.",
    participants: "Citizens · Community Feeders",
    handoffDetail:
      "Replaces scattered forwarded messages with a single structured case brief.",
  },
  {
    step: "02",
    title: "Connect",
    summary:
      "Bring local rescuers, transport helpers, and partner NGOs together around clear acknowledgement and coordination.",
    participants: "Verified Rescuers · NGOs · Volunteers",
    handoffDetail:
      "Responders confirm acknowledgement transparently rather than assuming someone else arrived.",
  },
  {
    step: "03",
    title: "Treat & Care",
    summary:
      "Bridge rescue hand-offs into veterinary evaluation, medication schedules, nutrition, and specialist follow-up.",
    participants: "Veterinarians · Nutrition & Rehab Experts",
    handoffDetail:
      "Clinical notes and care instructions remain tied to the animal rather than lost between clinics.",
  },
  {
    step: "04",
    title: "Recover & Continue",
    summary:
      "Support rehabilitation, safe fostering, adoption readiness, and calm lifelong everyday wellness.",
    participants: "Foster Homes · Groomers · Pet Parents",
    handoffDetail:
      "The same continuity supports companion pets at home and recovered community animals.",
  },
];

export const EXTENDED_CONTINUUM: string[] = [
  "Report",
  "Connect",
  "Rescue",
  "Transport",
  "Veterinary Care",
  "Treatment",
  "Follow-up",
  "Recovery",
  "Continued Care",
];

export const MOHALLA_PILLARS: MohallaPillar[] = [
  {
    number: "01",
    title: "Collective Empowerment",
    summary:
      "Giving neighbours, street feeders, and responders clearer shared context so compassion turns into coordinated action.",
  },
  {
    number: "02",
    title: "Conscious Living",
    summary:
      "Encouraging mindful choices in animal nutrition, humane handling, sanitation, and preventive everyday care.",
  },
  {
    number: "03",
    title: "Compassionate Coexistence",
    summary:
      "Building an ecosystem where pampered pets indoors and community animals on our streets receive equal dignity.",
  },
  {
    number: "04",
    title: "Cultural Revival",
    summary:
      "Honouring the Indian mohalla spirit — where looking out for the animals on your lane feels natural, shared, and sustained.",
  },
];

export const PARTNER_ROLE_GROUPS: PartnerRoleGroup[] = [
  {
    id: "clinical",
    group: "Clinical & Specialist Care",
    roles: [
      {
        id: "vets",
        name: "Veterinarians",
        scope: "Tele-consultations & scheduled clinic care",
        verificationFocus:
          "Registration council credentials, clinic address, and consultation hours reviewed manually.",
        activationNote:
          "Profiles stay private in review until credential verification and regional slot setup complete.",
      },
      {
        id: "experts",
        name: "Animal Experts",
        scope: "Behaviour, nutrition, training & physiotherapy",
        verificationFocus:
          "Qualifications, practice scope boundaries, and non-clinical care alignment verified.",
        activationNote:
          "Listed distinctly from licensed veterinary medicine once approved.",
      },
    ],
  },
  {
    id: "everyday",
    group: "Everyday Services & Commerce",
    roles: [
      {
        id: "groomers",
        name: "Groomers",
        scope: "Humane coat care & sanitation-first hygiene",
        verificationFocus:
          "Handling practices, equipment hygiene checklist, and studio/home-visit scope checked.",
        activationNote:
          "Published only inside active cities where service standards are confirmed.",
      },
      {
        id: "boarders",
        name: "Boarders",
        scope: "Supervised stays with transparent capacity limits",
        verificationFocus:
          "Facility environment, maximum simultaneous animal capacity, and emergency escalation plan reviewed.",
        activationNote:
          "No high-density unverified kennels; capacity limits remain explicit.",
      },
      {
        id: "walkers",
        name: "Pet Walkers",
        scope: "Consistent neighbourhood walking routines",
        verificationFocus:
          "Identity verification, safe-leash handling expectations, and service zone coverage checked.",
        activationNote: "Activated per verified neighbourhood catchment.",
      },
      {
        id: "sellers",
        name: "Marketplace Sellers",
        scope: "Responsible food, enrichment & care essentials",
        verificationFocus:
          "Business documentation, product provenance, and fulfilment SLAs reviewed before catalog listing.",
        activationNote:
          "Onboarding collects seller details now; live commerce opens when marketplace phase activates.",
      },
    ],
  },
  {
    id: "community",
    group: "Community & Welfare",
    roles: [
      {
        id: "rescuers",
        name: "Rescuers",
        scope: "Local emergency triage & safe transport",
        verificationFocus:
          "Identity check, local operating zone, and safe handling orientation confirmed.",
        activationNote:
          "Participates in coordinated Mohalla SOS hand-offs rather than unverified public lists.",
      },
      {
        id: "ngos",
        name: "NGOs & Shelters",
        scope: "Rehabilitation, shelter care & adoption coordination",
        verificationFocus:
          "Organization registration, authorized representative confirmation, and shelter capacity context.",
        activationNote:
          "Supports institutional multi-volunteer coordination and recovery documentation.",
      },
      {
        id: "volunteers",
        name: "Volunteers",
        scope: "Daily feeding, foster support & transport drives",
        verificationFocus:
          "Local city assignment, availability preferences, and role safety guidance.",
        activationNote:
          "Connects helpers into structured community circles without exposing private personal records.",
      },
    ],
  },
];

export const APP_INSTALL_GUIDES = {
  android: [
    "Open the AuMoha web app in Chrome on your Android phone.",
    "Tap the three-dot browser menu in the top-right corner.",
    "Choose Install app or Add to Home screen when offered.",
    "Launch AuMoha directly from your home screen with fast browser access.",
  ],
  ios: [
    "Open the AuMoha web app in Safari on your iPhone or iPad.",
    "Tap the Share icon on your browser toolbar.",
    "Scroll down and tap Add to Home Screen, then confirm Add.",
    "Open AuMoha anytime from your home screen without an App Store wait.",
  ],
  desktop: [
    "Visit the AuMoha web app in Chrome or Microsoft Edge.",
    "Click the Install icon inside the address bar or browser menu.",
    "Or bookmark the workspace URL for immediate access to bookings and records.",
  ],
} as const;

export const HOMEPAGE_FAQS = [
  {
    q: "Is AuMoha only for street-animal rescue, or also for companion pets?",
    a: "AuMoha is built as one connected animal-care ecosystem. Alongside community rescue coordination and Mohalla circles, pet parents can explore veterinary consultations, behaviour and nutrition specialists, grooming, boarding, walking, and curated essentials.",
  },
  {
    q: "Does reporting an animal in distress guarantee an instant rescue dispatch?",
    a: "No platform can ethically guarantee instant rescue dispatch everywhere. AuMoha structures the animal's locality, visible condition, and photos so verified local volunteers, rescuers, and partner NGOs can respond transparently where active.",
  },
  {
    q: "How are veterinarians, groomers, boarders, and NGOs verified?",
    a: "Every partner enters through a dedicated role-specific application with credential and scope checklists. Submissions go to manual review first and never automatically publish a public listing.",
  },
  {
    q: "How are service fees, bookings, and cancellations handled?",
    a: "Live booking and payment terms appear only for approved regional services with server-confirmed availability and versioned fee/cancellation terms — never simulated estimates on the informational website.",
  },
  {
    q: "Do I need an App Store download to use AuMoha?",
    a: "No. AuMoha runs directly in your mobile or desktop browser and can be added cleanly to your Android, iPhone, or desktop home screen using the guide above.",
  },
];
