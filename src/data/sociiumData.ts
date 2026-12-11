export type ServiceInterest =
  | "Clinical Coffee Podcast (Guest / Hospital)"
  | "Business Couch Show (Guest / Sponsor)"
  | "Reel Shoots for Doctors"
  | "Social Media & Branding for Doctors"
  | "Website for D2C Brand"
  | "Website for B2B Organisation";

export type PodcastPlatformId = "spotify" | "apple" | "amazon" | "youtube";

export interface PodcastPlatformLink {
  id: PodcastPlatformId;
  label: string;
  url: string;
}

export interface PodcastShow {
  id: "clinical-coffee" | "business-couch";
  name: string;
  tag: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  channelUrl: string;
  featuredVideoId: string;
  platforms?: PodcastPlatformLink[];
  stats: { label: string; value: string }[];
  audienceFocus: string;
  serviceValue: ServiceInterest;
}

export interface PodcastEpisode {
  id: string;
  youtubeId: string;
  show: "Clinical Coffee" | "Business Couch Show";
  guest: string;
  role: string;
  title: string;
  metric: string;
  thumbnail: string;
  youtubeUrl: string;
}

export interface DoctorShort {
  id: string;
  youtubeId: string;
  show: "Clinical Coffee" | "Business Couch Show";
  speaker: string;
  topic: string;
  viewsLabel: string;
  thumbnail: string;
  youtubeUrl: string;
}

export interface DoctorServiceCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel?: string;
  interest?: ServiceInterest;
  image: string;
  imageAlt: string;
  isWide?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_MARQUEE_ITEMS = [
  "Clinical Coffee Podcast",
  "The Business Couch Show",
  "Doctor Reel Shoots",
  "Medical Brand Authority",
  "VaidyaQ AI",
  "Vaidya Scribe",
  "Vaidya Ayush",
  "VORTIQ Business OS",
  "D2C High-Conversion Sites",
  "B2B Digital Systems",
];

export const PODCAST_SHOWS: PodcastShow[] = [
  {
    id: "clinical-coffee",
    name: "Clinical Coffee",
    tag: "Healthcare Media Platform",
    tagline: "India's Healthcare Podcast for Doctors Who Want to Be Seen, Heard and Trusted.",
    description:
      "A calm, studio-grade healthcare podcast where doctors, surgeons, and hospital leaders turn clinical experience into clear patient education and durable digital visibility.",
    image: "/clinical-coffee-studio.jpg",
    imageAlt: "Clinical Coffee healthcare podcast studio session with a doctor",
    channelUrl: "https://www.youtube.com/@ClinicalCoffee",
    featuredVideoId: "d0C-V18Nm4Y",
    platforms: [
      {
        id: "spotify",
        label: "Spotify",
        url: "https://open.spotify.com/show/7Dx12PEEe3t48HUndFcZyB",
      },
      {
        id: "apple",
        label: "Apple Podcasts",
        url: "https://podcasts.apple.com/in/podcast/clinical-coffee/id1892364540",
      },
      {
        id: "amazon",
        label: "Amazon Music",
        url: "https://music.amazon.com/podcasts/229b4438-4e85-471f-94ca-1485c9e51f81",
      },
      {
        id: "youtube",
        label: "YouTube",
        url: "https://www.youtube.com/@ClinicalCoffee",
      },
    ],
    stats: [
      { label: "Subscribers", value: "30.6K+" },
      { label: "Total Views", value: "19.3 Lakh+" },
      { label: "Top Episode", value: "2.52 Lakh+" },
      { label: "Videos Published", value: "67" },
    ],
    audienceFocus: "Doctors, specialists, clinics, and hospital leaders across India",
    serviceValue: "Clinical Coffee Podcast (Guest / Hospital)",
  },
  {
    id: "business-couch",
    name: "Business Couch Show",
    tag: "Leadership & Founder Podcast",
    tagline: "Your Business Story Deserves More Than a Post. It Deserves a Platform.",
    description:
      "Long-form founder, CXO, and operator conversations diving into how real companies are built, positioned, and scaled, turned into an evergreen multi-channel asset.",
    image: "/business-couch-suit.jpg",
    imageAlt: "The Business Couch Show studio conversation with founder guest",
    channelUrl: "https://www.youtube.com/@TheBusinessCouchShow",
    featuredVideoId: "PoU7nPcw7U4",
    platforms: [
      {
        id: "youtube",
        label: "YouTube",
        url: "https://www.youtube.com/@TheBusinessCouchShow",
      },
    ],
    stats: [
      { label: "Subscribers", value: "16.3K+" },
      { label: "Total Views", value: "6.4 Lakh+" },
      { label: "Videos Published", value: "66" },
      { label: "Top Short", value: "36K+" },
    ],
    audienceFocus: "Founders, CXOs, D2C operators, and B2B industry leaders",
    serviceValue: "Business Couch Show (Guest / Sponsor)",
  },
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: "cc-nisarga",
    youtubeId: "d0C-V18Nm4Y",
    show: "Clinical Coffee",
    guest: "Dr. Nisarga",
    role: "Cardiology & Interventional Insights",
    title: "Stent or Bypass? How Doctors Actually Decide",
    metric: "2K+ Views",
    thumbnail: "https://i.ytimg.com/vi/d0C-V18Nm4Y/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=d0C-V18Nm4Y",
  },
  {
    id: "bcs-edwisely",
    youtubeId: "PoU7nPcw7U4",
    show: "Business Couch Show",
    guest: "Edwisely Founders",
    role: "Higher Education & EdTech",
    title: "Why Two Founders Are Rethinking the Future of Higher Education",
    metric: "New Episode",
    thumbnail: "https://i.ytimg.com/vi/PoU7nPcw7U4/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=PoU7nPcw7U4",
  },
  {
    id: "bcs-kalories",
    youtubeId: "FdPVTU5G4Ls",
    show: "Business Couch Show",
    guest: "Dr. Rakesh Gandla",
    role: "Founder · Kalories Chocolate",
    title: "How Kalories Is Reinventing Chocolate in India",
    metric: "5.4K+ Views",
    thumbnail: "https://i.ytimg.com/vi/FdPVTU5G4Ls/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=FdPVTU5G4Ls",
  },
  {
    id: "cc-prasad",
    youtubeId: "lJyTSzfHTvc",
    show: "Clinical Coffee",
    guest: "Dr. VSV Prasad",
    role: "Founder, Lotus Hospitals · Hyderabad",
    title: "The Call No Parent Should Miss: Pediatric Critical Care",
    metric: "2.52 Lakh+ Views",
    thumbnail: "https://i.ytimg.com/vi/lJyTSzfHTvc/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=lJyTSzfHTvc",
  },
  {
    id: "cc-kinnera",
    youtubeId: "52sMmbultD4",
    show: "Clinical Coffee",
    guest: "Dr. Kinnera Reddy",
    role: "Aesthetic Medicine Specialist",
    title: "Understanding Aesthetic Medicine Beyond Social Myths",
    metric: "1.11 Lakh+ Views",
    thumbnail: "https://i.ytimg.com/vi/52sMmbultD4/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=52sMmbultD4",
  },
  {
    id: "bcs-bizrights",
    youtubeId: "Oq-blnWPVUc",
    show: "Business Couch Show",
    guest: "V Rajesh",
    role: "Founder, BizRights",
    title: "Inside the World of Trademarks and Brand Protection",
    metric: "13.5K+ Views",
    thumbnail: "https://i.ytimg.com/vi/Oq-blnWPVUc/sddefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Oq-blnWPVUc",
  },
  {
    id: "cc-venkat",
    youtubeId: "Irr6ACVqPYg",
    show: "Clinical Coffee",
    guest: "Dr. Venkat Ramesh",
    role: "Infectious Diseases Specialist",
    title: "HIV and STIs: What Everyone Should Know",
    metric: "1.3K+ Views",
    thumbnail: "https://i.ytimg.com/vi/Irr6ACVqPYg/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Irr6ACVqPYg",
  },
  {
    id: "bcs-akhila",
    youtubeId: "0PFk201IpBM",
    show: "Business Couch Show",
    guest: "Dr. Akhila Reddy",
    role: "AMC Hospital · Healthcare Leadership",
    title: "Why Every Family Needs a Doctor They Can Trust",
    metric: "13.4K+ Views",
    thumbnail: "https://i.ytimg.com/vi/0PFk201IpBM/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=0PFk201IpBM",
  },
  {
    id: "cc-ashutosh",
    youtubeId: "ZZS3bKjHK7I",
    show: "Clinical Coffee",
    guest: "Dr. Ashutosh Kumar",
    role: "Senior Cardiologist",
    title: "Palpitations, Heart Blocks and Sudden Cardiac Arrest Explained",
    metric: "14.1K+ Views",
    thumbnail: "https://i.ytimg.com/vi/ZZS3bKjHK7I/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=ZZS3bKjHK7I",
  },
  {
    id: "bcs-eride",
    youtubeId: "PAKSYRSx_pI",
    show: "Business Couch Show",
    guest: "Devender Reddy",
    role: "EV & Mobility Leadership · E-Ride",
    title: "Charging the Future: Inside India's EV Leadership Shift",
    metric: "10.8K+ Views",
    thumbnail: "https://i.ytimg.com/vi/PAKSYRSx_pI/sddefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=PAKSYRSx_pI",
  },
  {
    id: "cc-dikshit",
    youtubeId: "jvg1v6jsEL0",
    show: "Clinical Coffee",
    guest: "Dr. SRK Dikshit",
    role: "Orthopedic & Joint Replacement Specialist",
    title: "Knee Pain: When Do You Actually Need Joint Replacement Surgery?",
    metric: "12.1K+ Views",
    thumbnail: "https://i.ytimg.com/vi/jvg1v6jsEL0/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=jvg1v6jsEL0",
  },
  {
    id: "bcs-eegg",
    youtubeId: "8H7JMX1g6X8",
    show: "Business Couch Show",
    guest: "E Egg Shop Founders",
    role: "Food Quality & D2C Brand",
    title: "The Truth About Premium Eggs & Brand Trust",
    metric: "10.2K+ Views",
    thumbnail: "https://i.ytimg.com/vi/8H7JMX1g6X8/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=8H7JMX1g6X8",
  },
];

export const DOCTOR_SHORTS: DoctorShort[] = [
  {
    id: "short-dehydration",
    youtubeId: "KrfYZULfeoU",
    show: "Clinical Coffee",
    speaker: "Dr. VSV Prasad",
    topic: "How to Spot Dehydration in Kids During a Heatwave",
    viewsLabel: "167.3K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/KrfYZULfeoU/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/KrfYZULfeoU",
  },
  {
    id: "short-plastic",
    youtubeId: "4h0IBrN2BM8",
    show: "Clinical Coffee",
    speaker: "Dr. Kinnera Reddy",
    topic: "What Movies Get Wrong About Plastic Surgery",
    viewsLabel: "102.8K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/4h0IBrN2BM8/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/4h0IBrN2BM8",
  },
  {
    id: "short-nicu",
    youtubeId: "k_BOXyzCQQM",
    show: "Clinical Coffee",
    speaker: "Dr. VSV Prasad",
    topic: "Post-Discharge Care for Fragile Infants",
    viewsLabel: "102.7K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/k_BOXyzCQQM/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/k_BOXyzCQQM",
  },
  {
    id: "short-heatstroke",
    youtubeId: "z3KSI9MHagc",
    show: "Clinical Coffee",
    speaker: "Clinical Coffee Panel",
    topic: "Heat Stress vs. Heat Stroke: What Is the Real Difference?",
    viewsLabel: "90.4K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/z3KSI9MHagc/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/z3KSI9MHagc",
  },
  {
    id: "short-whitecoat",
    youtubeId: "MG3u5J3oCSg",
    show: "Clinical Coffee",
    speaker: "Clinical Coffee",
    topic: "The Secret Burden Every Doctor Carries",
    viewsLabel: "57.9K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/MG3u5J3oCSg/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/MG3u5J3oCSg",
  },
  {
    id: "short-dentistry",
    youtubeId: "xQZTD_OWQZw",
    show: "Clinical Coffee",
    speaker: "Dr. Gayatri Moghe",
    topic: "Why DIY Dentistry and Online Jaw Expanders Are Dangerous",
    viewsLabel: "41.7K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/xQZTD_OWQZw/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/xQZTD_OWQZw",
  },
  {
    id: "short-fever",
    youtubeId: "ffsE6Usx2-Y",
    show: "Clinical Coffee",
    speaker: "Dr. K. Shiva Reddy",
    topic: "Childhood Fever, Flu and Dengue: What Parents Should Know",
    viewsLabel: "31.8K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/ffsE6Usx2-Y/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/ffsE6Usx2-Y",
  },
  {
    id: "short-airway",
    youtubeId: "TkiibyLvMCM",
    show: "Clinical Coffee",
    speaker: "Dr. Lakshmi Sravya",
    topic: "Oral Function, Airway and Facial Growth Explained",
    viewsLabel: "28.1K Views · YouTube Shorts",
    thumbnail: "https://i.ytimg.com/vi/TkiibyLvMCM/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/TkiibyLvMCM",
  },
];

export const DOCTOR_BRANDING_SERVICES: DoctorServiceCard[] = [
  {
    id: "doctor-positioning",
    eyebrow: "Positioning & Identity",
    title: "Personal Branding for Doctors",
    description:
      "Clarify your specialty voice, visual identity, and clinical messaging so patients trust your judgment before their first consultation.",
    image: "/clinical-coffee-studio.jpg",
    imageAlt: "Doctor speaking in studio for personal branding",
  },
  {
    id: "doctor-social",
    eyebrow: "Managed Channels",
    title: "Social Media for Doctors & Clinics",
    description:
      "End-to-end Instagram Reels, YouTube Shorts, and LinkedIn calendar management designed around clinical accuracy and consistent reach.",
    image: "/blog/podcast-strategy-thought-leadership-india.webp",
    imageAlt: "Podcast and social media strategy planning",
  },
  {
    id: "patient-education",
    eyebrow: "Educational Assets",
    title: "Patient Education & Awareness Films",
    description:
      "Turn frequently asked consultation questions into accessible multilingual explainers and high-retention short-form video series.",
    image: "/blog/ai-filmmaking-commercials-indian-brands.webp",
    imageAlt: "Medical studio video production set",
  },
  {
    id: "ai-repurposing",
    eyebrow: "Content Multiplier",
    title: "One Sitting, Full Content Library",
    description:
      "Convert one podcast conversation or studio batch into 10 to 15 edited reels, YouTube Shorts, LinkedIn clips, and patient articles.",
    image: "/blog/founder-podcast-interview-preparation.webp",
    imageAlt: "Host and doctor preparing studio notes",
  },
  {
    id: "clinic-growth",
    eyebrow: "Growth Intelligence",
    title: "Hospital & Service-Line Growth",
    description:
      "Align doctor visibility, clinic websites, local discovery, and performance campaigns so awareness leads to measurable consultations.",
    image: "/blog/ai-led-digital-performance-marketing-india.webp",
    imageAlt: "Strategists reviewing campaign analytics",
  },
  {
    id: "vaidya-ecosystem",
    eyebrow: "Healthcare Software",
    title: "Connected Vaidya Healthcare Stack",
    description:
      "Extend beyond media into VaidyaQ compliance readiness, Vaidya Scribe ambient SOAP documentation, and Vaidya Ayush engagement.",
    image: "/blog/ai-software-development-growing-businesses.webp",
    imageAlt: "Healthcare operations software team",
  },
  {
    id: "doctor-sprint-cta",
    eyebrow: "Studio + Brand Sprint",
    title: "Book a Doctor Reel & Branding Session",
    description:
      "Walk into our Hyderabad studio with zero prep friction. We handle scripting, teleprompter support, multi-cam lighting, editing, and social distribution.",
    ctaLabel: "Book Doctor Session",
    interest: "Reel Shoots for Doctors",
    image: "/founder-aravind-menon.jpg",
    imageAlt: "SOCIIUM studio session with Aravind Menon",
    isWide: true,
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Diagnose & Script Topics",
    description:
      "We map your specialty, patient questions, and authority goals into a focused topic brief with clear clinical boundaries.",
  },
  {
    step: "02",
    title: "One Studio Sitting or Podcast",
    description:
      "Show up at our studio with full camera, lighting, audio, and conversational direction ready so you record comfortably.",
  },
  {
    step: "03",
    title: "Edit, Caption & Review",
    description:
      "Our post-production team cuts episodes, vertical 9:16 reels, and graphics, then shares them for clinical accuracy review.",
  },
  {
    step: "04",
    title: "Publish & Compound Trust",
    description:
      "We publish across YouTube, Instagram, and LinkedIn while feeding insights back into your next monthly shoot.",
  },
];

export const SPOTLIGHT_SLIDES = [
  {
    id: "founder-note",
    tag: "Founder's Note · SOCIIUM",
    headline:
      "SOCIIUM is built for organisations and doctors who want creative ambition and operating intelligence to move together.",
    body: "The work is simple to describe and hard to fake: build useful systems, tell sharper stories, and keep improving before the market demands it.",
    name: "Aravind Menon",
    role: "Founder, SOCIIUM · Hyderabad, India",
    avatar: "/founder-aravind-menon.jpg",
    bgImage: "/founder-aravind-menon.jpg",
  },
  {
    id: "clinical-reach",
    tag: "Verified Reach · Clinical Coffee",
    headline:
      "19.3 Lakh+ views and 30.6K+ subscribers built across 67 calm, doctor-led episodes & Shorts.",
    body: "From pediatric critical care with Dr. VSV Prasad to aesthetic medicine with Dr. Kinnera Reddy and dental science with Dr. Gayatri Moghe, patients discover trusted doctors before visiting.",
    name: "Clinical Coffee",
    role: "2.52 Lakh+ Top Episode · 167.3K Top Short",
    avatar: "/clinical-coffee-studio.jpg",
    bgImage: "/clinical-coffee-studio.jpg",
  },
  {
    id: "bcs-reach",
    tag: "Verified Reach · Business Couch Show",
    headline:
      "6.4 Lakh+ views and 16.3K+ subscribers across 66 videos turning founder journeys into digital platforms.",
    body: "Designed for founders, CXOs, and operators across D2C, EV, real estate, healthcare, and legal tech to explain their conviction beyond short ad spots.",
    name: "The Business Couch Show",
    role: "Long-Form Leadership Media Ecosystem",
    avatar: "/business-couch-suit.jpg",
    bgImage: "/business-couch-suit.jpg",
  },
];

export const WEB_SHOWCASE_TRACKS = [
  {
    id: "d2c",
    label: "Websites for D2C Brands",
    headline: "Storefronts, product films, and landing funnels built to convert attention into orders.",
    description:
      "We pair AI-assisted commercial video with crisp mobile-first product architecture, fast page loads, clear offer hierarchy, and performance campaign attribution.",
    deliverables: [
      "Conversion-focused D2C landing pages & Shopify/custom storefronts",
      "Embedded 3D product commercials & looping brand visuals",
      "Campaign creative testing tied to landing-page analytics",
      "Automated WhatsApp, CRM, and post-purchase n8n workflows",
    ],
    videoSrc: "/sociium-whiskey-sour.mp4",
    videoLabel: "D2C Product Commercial Spot",
    interest: "Website for D2C Brand" as ServiceInterest,
  },
  {
    id: "b2b",
    label: "Websites for B2B Organisations",
    headline: "Authority-driven web systems, custom portals, and connected business workflows.",
    description:
      "Built for hospitals, SaaS teams, real estate developers, and enterprise groups that need positioning clarity, interactive tools, and custom software integration.",
    deliverables: [
      "Enterprise positioning, architecture, and responsive web engineering",
      "Interactive inquiry funnels, calculators, and lead routing",
      "Custom dashboards, client portals, and VORTIQ OS integrations",
      "AI Research & Intelligence briefs backing every market claim",
    ],
    videoSrc: "/sociium-3d-commercial-visuals.mp4",
    videoLabel: "B2B Brand & Technology Showcase",
    interest: "Website for B2B Organisation" as ServiceInterest,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I appear on Clinical Coffee or The Business Couch Show?",
    answer:
      "Use the embedded inquiry form below and select Clinical Coffee Podcast or Business Couch Show. Share your specialty or company context, and our editorial team will send a brief and available studio dates in Hyderabad.",
  },
  {
    question: "How do reel shoots for doctors work if I have a busy OPD schedule?",
    answer:
      "We batch everything into a single planned studio sitting. Before you arrive, our team prepares topic prompts and bullet points. With teleprompter support and guided questions, one session produces 10 to 15 edited medical reels.",
  },
  {
    question: "Do doctors get to review reels and captions before publishing?",
    answer:
      "Yes. Clinical accuracy and patient communication clarity come first. Every edited reel, subtitle track, and educational caption goes through your approval before it is scheduled on Instagram, YouTube, or LinkedIn.",
  },
  {
    question: "What does Social Media & Branding for Doctors include?",
    answer:
      "It covers positioning, visual identity, Clinical Coffee podcast features, batch doctor reel shoots, vertical video editing with medical graphics, channel management across Instagram/YouTube/LinkedIn, and patient education campaigns.",
  },
  {
    question: "What is the difference between your D2C and B2B website builds?",
    answer:
      "D2C websites focus on brand storytelling, visual product showcases, fast checkout/lead capture, and performance ad attribution. B2B websites focus on buyer trust, structured solution architecture, interactive tools, and CRM or VORTIQ workflow integration.",
  },
  {
    question: "Can one podcast episode be repurposed into reels and blog articles?",
    answer:
      "Yes. One long-form podcast recording is engineered to output the full YouTube episode, 10 to 15 vertical Shorts/Reels, LinkedIn leadership cuts, quote assets, and SEO-structured articles.",
  },
  {
    question: "Does SOCIIUM also build healthcare compliance or clinic software?",
    answer:
      "Yes. Alongside media and branding, SOCIIUM builds healthcare technology including VaidyaQ AI (compliance readiness), Vaidya Scribe (ambient clinical documentation), and Vaidya Ayush.",
  },
  {
    question: "Where is SOCIIUM located and do you work outside Hyderabad?",
    answer:
      "SOCIIUM is based in Hyderabad, India, serving doctors, hospitals, D2C brands, and B2B organisations across India, with remote podcast and website delivery workflows available nationwide.",
  },
];
