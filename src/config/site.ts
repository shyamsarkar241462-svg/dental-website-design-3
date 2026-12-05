export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export type ArchiveCategory = 'All' | 'Veneers' | 'Aligners' | 'Implants';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface ArchiveCase {
  id: string;
  title: string;
  category: Exclude<ArchiveCategory, 'All'>;
  locationYear: string;
  aspect: 'portrait' | 'landscape';
  image: string;
  beforeImage: string;
  summary: string;
}

export interface CuratedOffering {
  number: string;
  slug: string;
  title: string;
  scope: string;
  investment: string;
  previewImage: string;
}

export interface EditorialWhisper {
  id: string;
  quote: string;
  attribution: string;
  commission: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  treatment: string;
  rating: number;
  date: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  wordmark: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    ctaLabel: string;
    image: string;
  };
  manifesto: {
    statement: string;
    established: string;
  };
  archiveCases: ArchiveCase[];
  curatedOfferings: CuratedOffering[];
  scarcity: {
    status: string;
    headline: string;
    ctaLabel: string;
  };
  recognitions: string[];
  whispers: EditorialWhisper[];
  atelierPillars: { title: string; description: string }[];
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane',
  wordmark: 'A R V A N E',
  subtitle: 'PRIVATE DENTAL ATELIER',
  name: 'Arvane Dental Atelier',
  niche: 'Dentist',
  nicheLabel: 'Private Dental Atelier',
  tagline: 'Bespoke smile architecture & implantology in Jaipur.',
  description:
    'Private cosmetic dentistry and zirconia implant atelier in Raja Park, Jaipur led by Dr. Aian Khan. By appointment only.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'atelier@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (By Appointment Only)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (Private Appointments)',
    },
  ],
  hero: {
    eyebrow: 'JAIPUR • PRIVATE DENTAL ATELIER • EST. 2016',
    headline: 'Bespoke smile architecture crafted for the discerning few.',
    subtext:
      'Accepting select cosmetic veneer, clear aligner, and zirconia implant commissions for 2026–27.',
    ctaLabel: 'Inquire for 2026–27',
    image: '/images/hero-studio.jpg',
  },
  manifesto: {
    statement:
      'We do not practice high-volume dentistry. Every restoration is approached as a singular architectural commission—crafted with patience, restraint, and microscopic precision.',
    established: 'EST. 2016 · DR. AIAN KHAN · JAIPUR',
  },
  archiveCases: [
    {
      id: 'arch-veneers',
      title: 'Hand-Layered E-Max Veneer Suite',
      category: 'Veneers',
      locationYear: 'JAIPUR · 2026',
      aspect: 'portrait',
      image: '/images/after-veneers.jpg',
      beforeImage: '/images/before-veneers.jpg',
      summary: 'Ultra-thin 0.3mm porcelain veneers calibrated to facial symmetry and natural incisal translucency.',
    },
    {
      id: 'arch-aligners',
      title: 'Diastema Closure & Arch Alignment',
      category: 'Aligners',
      locationYear: 'RAJA PARK · 2026',
      aspect: 'landscape',
      image: '/images/after-aligners.jpg',
      beforeImage: '/images/before-aligners.jpg',
      summary: 'Discreet 3D-printed clear aligner sequence completing a 2.5mm midline closure without brackets.',
    },
    {
      id: 'arch-implant',
      title: 'Guided Monolithic Zirconia Implant',
      category: 'Implants',
      locationYear: 'JAIPUR · 2026',
      aspect: 'landscape',
      image: '/images/after-implant.jpg',
      beforeImage: '/images/before-implant.jpg',
      summary: 'Keyhole 3D CBCT-guided Swiss implant placement with custom-shaded ceramic crown.',
    },
    {
      id: 'arch-full-arch',
      title: 'All-on-4 Full-Arch Rehabilitation',
      category: 'Implants',
      locationYear: 'C-SCHEME · 2025',
      aspect: 'portrait',
      image: '/images/after-full-arch.jpg',
      beforeImage: '/images/before-full-arch.jpg',
      summary: 'Fixed titanium-supported full arch prosthesis restoring natural phonetics and bite strength.',
    },
  ],
  curatedOfferings: [
    {
      number: '01',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Porcelain Veneer Architecture',
      scope: '3D facial smile simulation, minimal 0.3mm prep, handcrafted E-Max ceramic.',
      investment: 'From ₹96,000',
      previewImage: '/images/after-veneers.jpg',
    },
    {
      number: '02',
      slug: 'dental-implants-jaipur',
      title: 'Swiss Zirconia & Titanium Implants',
      scope: '3D CBCT keyhole placement with immediate-load custom ceramic prosthetics.',
      investment: 'From ₹32,000',
      previewImage: '/images/after-implant.jpg',
    },
    {
      number: '03',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Bespoke Clear Aligner Therapy',
      scope: '60-second 3Shape TRIOS scan and invisible sequential orthodontic trays.',
      investment: 'From ₹55,000',
      previewImage: '/images/after-aligners.jpg',
    },
    {
      number: '04',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Diode Laser Enamel Brightening',
      scope: 'Single-session cold-light Biolase activation with mineral desensitising.',
      investment: 'From ₹9,500',
      previewImage: '/images/after-whitening.jpg',
    },
  ],
  scarcity: {
    status: 'LIMITED AVAILABILITY FOR Q4 2026',
    headline:
      'To maintain uncompromising precision, Dr. Aian Khan accepts only 18 full-smile commissions per quarter. 3 private slots remaining.',
    ctaLabel: 'Reserve a Consultation',
  },
  recognitions: [
    'STRAUMANN SWISS CERTIFIED',
    '3SHAPE DIGITAL PARTNER',
    'US-FDA BIOLASE STUDIO',
    'CLASS-B STERILE SUITE',
  ],
  whispers: [
    {
      id: 'whisp-1',
      quote:
        'There is no rush, no crowded waiting room, and zero sales pressure. Every millimeter of my porcelain veneers was previewed digitally before a single tooth was touched.',
      attribution: 'M. K. — C-SCHEME, JAIPUR',
      commission: 'E-MAX VENEER COMMISSION',
    },
    {
      id: 'whisp-2',
      quote:
        'Dr. Aian Khan completed my father’s guided implant with quiet precision and complete transparency. The studio feels more like a private architectural sanctuary than a clinic.',
      attribution: 'A. A. — TILAK NAGAR, JAIPUR',
      commission: 'ZIRCONIA IMPLANT RESTORATION',
    },
  ],
  atelierPillars: [
    {
      title: 'Bespoke Facial Harmony',
      description:
        'Proportions, enamel translucency, and gum contours are calibrated to your natural bone structure—never template white.',
    },
    {
      title: 'Swiss & German Archival Materials',
      description:
        'Exclusively Straumann implants, Ivoclar E-Max ceramics, and 3Shape TRIOS digital intraoral workflows.',
    },
    {
      title: 'Complete Private Discretion',
      description:
        'Single-patient scheduling in our Raja Park suite guarantees zero waiting-room overlap and unhurried clinical focus.',
    },
  ],
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Founder & Chief Implantologist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years Clinical Practice',
    locationBadge: 'Raja Park, Jaipur',
    quote:
      'True aesthetic dentistry is invisible—it restores effortless confidence without ever looking manufactured.',
    bio: 'Dr. Aian Khan founded Arvane Dental Atelier in Jaipur to replace hurried, high-volume clinics with quiet, evidence-based restorative artistry.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      'Specialist in Guided Zirconia Implants & E-Max Smile Architecture',
      '7-step Class-B vacuum autoclave sterilisation protocol',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Meera Khandelwal',
      initials: 'MK',
      treatment: 'Porcelain Veneers',
      rating: 5,
      date: '1 month ago',
      text: 'Unhurried, deeply reassuring, and extraordinarily natural results.',
    },
    {
      id: 'rev-2',
      name: 'Ankur Agarwal',
      initials: 'AA',
      treatment: 'Dental Implant',
      rating: 5,
      date: '3 weeks ago',
      text: 'Quiet clinical precision with complete transparency from day one.',
    },
  ],
  services: [
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Dental Implants',
      category: 'Implants',
      shortDescription:
        'Guided keyhole titanium & zirconia implants engineered for lifelong structural harmony.',
      fullDescription:
        '3D CBCT-guided Swiss implant placement for rapid healing and lifelike strength at Arvane Dental Atelier.',
      priceRange: '₹32,000 – ₹55,000',
      duration: 'From 1-Day Loading',
      badge: 'Swiss Certified',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan & bone density mapping',
        'Painless keyhole placement under local anaesthesia',
        'Custom shade-matched monolithic zirconia crown fixation',
      ],
      faqs: [
        {
          question: 'How long do Swiss zirconia implants last?',
          answer:
            'With routine hygiene and annual clinical maintenance, FDA-approved implants are engineered for 20+ years to lifetime performance.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Porcelain Veneer Architecture',
      category: 'Cosmetic',
      shortDescription:
        'Ultra-thin 0.3mm E-Max porcelain veneers crafted for natural facial symmetry.',
      fullDescription:
        'Preview your new smile digitally before we touch a single tooth. Minimally invasive porcelain crafted for natural translucency.',
      priceRange: '₹14,000 – ₹20,000 / tooth',
      duration: '2–3 Private Visits',
      badge: 'Signature Commission',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        '3D Digital Smile Design & physical trial preview',
        'Conservative 0.3mm enamel preparation & 3Shape scan',
        'Microscopic bonding of handcrafted E-Max porcelain veneers',
      ],
      faqs: [
        {
          question: 'Do E-Max veneers look natural under daylight?',
          answer:
            'Yes. We match natural enamel translucency and micro-texture rather than opaque artificial white.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligners',
      category: 'Cosmetic',
      shortDescription:
        'Invisible, removable 3D-printed trays calibrated for discreet alignment.',
      fullDescription:
        'Custom clear aligner therapy designed for executives and professionals seeking discreet orthodontic refinement.',
      priceRange: '₹55,000 – ₹1,20,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        '60-second 3Shape TRIOS intraoral scan & simulation',
        'Sequential custom aligner trays delivered',
        'Bi-monthly clinical refinements & retainers',
      ],
      faqs: [
        {
          question: 'Are clear aligners noticeable in meetings?',
          answer:
            'The medical-grade polymer trays are virtually invisible at conversational distance.',
        },
      ],
    },
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Diode Laser Brightening',
      category: 'Cosmetic',
      shortDescription:
        'Single-session 4–6 shade enamel brightening with mineral desensitising.',
      fullDescription:
        'Desensitising-infused Biolase Diode whitening tailored before weddings, portraits, or milestone events.',
      priceRange: '₹9,500 – ₹14,000',
      duration: 'Single Visit (45 min)',
      featuredTier: 'standard',
      iconName: 'Sun',
      procedureSteps: [
        'Shade calibration & ultrasonic enamel polishing',
        'Protective gingival barrier & mineral gel',
        '3 cycles of cold-light diode laser activation',
      ],
      faqs: [
        {
          question: 'Does laser brightening cause sensitivity?',
          answer:
            'Our remineralising post-laser protocol keeps sensitivity minimal to zero.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: [
        'Behind Ramada Hotel, Lane No. 1',
        '2 mins from Bees Dukaan',
        'Private parking outside the suite',
      ],
      description:
        'Located at 362/1, Lane No. 1 behind Ramada Hotel in Raja Park, Arvane Dental Atelier brings private cosmetic dentistry and guided implantology by Dr. Aian Khan.',
      highlights: [
        'Led by Dr. Aian Khan (BDS, MDS)',
        'E-Max Veneers, Clear Aligners & Guided Zirconia Implants',
        'By-appointment-only single-patient scheduling',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Atelier located in Raja Park?',
          answer:
            '362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Discerning families from Adarsh Nagar and Jawahar Nagar visit Arvane Dental Atelier for private smile architecture and painless implantology.',
      highlights: [
        'MDS Specialist Implantologist & Cosmetic Architect',
        'Class-B vacuum autoclave sterilisation',
        'Zero waiting-room overlap',
      ],
      faqs: [
        {
          question: 'How do I reserve a private consultation near Adarsh Nagar?',
          answer:
            'Submit a private inquiry online or message our studio directly via WhatsApp.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'C-Scheme Corridor'],
      description:
        'Private restorative dentistry, single-sitting endodontics, and bespoke veneers for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        'Unhurried 45-minute private appointments',
        'Direct concierge coordination at 63772732XX',
        '3D digital diagnostics on site',
      ],
      faqs: [
        {
          question: 'Do you accept Sunday appointments for Tilak Nagar residents?',
          answer:
            'Yes, private Sunday morning slots (11:00 AM – 1:30 PM) are available by prior reservation.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How does a private consultation at Arvane begin?',
      answer:
        'Every commission begins with a 45-minute private diagnostic session, 3Shape 3D intraoral scan, and a written architectural treatment plan.',
    },
    {
      question: 'Why are commissions limited per quarter?',
      answer:
        'Dr. Aian Khan personally oversees every digital design, shade calibration, and surgical placement without delegating to junior associates.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 510,
  },
};
