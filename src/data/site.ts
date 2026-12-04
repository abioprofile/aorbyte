export const site = {
  name: "Aorbyte Technologies",
  description:
    "Building Africa’s connected future through NFC technology. Explore Aorbyte’s digital identity, smart hardware, attendance, access and payment ecosystem.",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "",
  location: "Lagos, Nigeria",
  navigation: [
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Solutions", href: "#solutions" },
    { label: "Our vision", href: "#vision" },
  ],
};

export type ProductId = "abiosite" | "astore" | "aedu" | "awallet" | "sekured";
export type Product = {
  id: ProductId;
  name: string;
  category: string;
  headline: string;
  description: string;
  detail: string;
  features: string[];
  stage: string;
};

export const products: Product[] = [
  {
    id: "abiosite",
    name: "Abiosite",
    category: "DIGITAL IDENTITY",
    headline: "Your identity, connected.",
    description:
      "Your profile, your business, your next connection. Bring them together in one digital home.",
    detail:
      "Abiosite connects a shareable digital profile with your Apcard. Built for creators, entrepreneurs and the people they meet, it brings personal profiles and business storefronts into one platform.",
    features: [
      "Personal profiles and link-in-bio pages",
      "Business storefronts",
      "Connected NFC cards",
      "Workforce identity and staff tools in development",
    ],
    stage: "Personal identity platform · Enterprise expansion in development",
  },
  {
    id: "astore",
    name: "Astore",
    category: "SMART HARDWARE",
    headline: "Small hardware. Big possibilities.",
    description:
      "Meet the physical side of your digital world. NFC cards, wearables and everyday essentials.",
    detail:
      "Astore is Aorbyte’s hardware marketplace, connecting the digital platform to the real world. Choose a format that fits the way you work, connect and move.",
    features: [
      "Apcard NFC identity cards",
      "AtapBand wearables and keychains",
      "Metal and wooden card options",
      "Hardware designed to connect with Abiosite",
    ],
    stage: "NFC hardware marketplace",
  },
  {
    id: "aedu",
    name: "Aedu",
    category: "CONNECTED EDUCATION",
    headline: "Every student. Every day.",
    description:
      "A simple tap for school attendance. A clearer picture for teachers and parents.",
    detail:
      "Aedu brings NFC-based attendance to schools. Students tap their cards at checkpoints, attendance is recorded, and school teams and parents stay informed.",
    features: [
      "NFC card-based attendance",
      "Real-time attendance records for teachers",
      "Parent alerts",
      "A foundation for connected school services",
    ],
    stage: "Education-sector focus",
  },
  {
    id: "awallet",
    name: "Awallet",
    category: "PAYMENTS",
    headline: "Everyday payments. One familiar tap.",
    description:
      "Our next step: connect school purchases to the same NFC card, then bring tap-to-pay to more businesses.",
    detail:
      "Awallet is Aorbyte’s planned payment layer. The first focus is school payments alongside Aedu, followed by a broader mobile point-of-sale and tap-to-pay vision.",
    features: [
      "School payments as the first planned use case",
      "A shared card experience alongside Aedu",
      "Canteen and school-related purchases",
      "A longer-term mobile POS and SoftPOS roadmap",
    ],
    stage: "In development · Planned payment capabilities",
  },
  {
    id: "sekured",
    name: "SekuredRealEstate",
    category: "SMART ACCESS",
    headline: "Better access starts at the door.",
    description:
      "Bring smart locks, identity cards and access management together for your property.",
    detail:
      "SekuredRealEstate is Aorbyte’s smart-access offering for real estate teams. It combines RFID door locks, installation, access control and staff identity in one solution.",
    features: [
      "RFID smart door locks",
      "Installation for buildings",
      "Staff identity cards",
      "Access control and attendance solutions",
    ],
    stage: "Property access solutions",
  },
];

export const solutions = [
  {
    id: "creators",
    label: "Creators",
    eyebrow: "MAKE EVERY INTRODUCTION COUNT",
    title: "Your work deserves\na better introduction.",
    description:
      "Turn a first meeting into a lasting connection. Share your profile, showcase your work and put your business in someone’s pocket with a simple tap.",
    features: [
      "One home for your links and work",
      "An NFC card that travels with you",
      "A profile you can keep up to date",
    ],
    products: "Abiosite + Apcard",
    enquiry: "Digital identity",
  },
  {
    id: "businesses",
    label: "Businesses",
    eyebrow: "CONNECT THE PEOPLE BEHIND THE WORK",
    title: "A more connected\nworking day.",
    description:
      "Bring your team’s identity into one ecosystem. Our enterprise expansion is being developed around workforce identity, with attendance and access-control add-ons.",
    features: [
      "Enterprise staff identity cards",
      "Workforce tools in development",
      "Attendance and access-control add-ons",
    ],
    products: "Abiosite Business + Apcard",
    enquiry: "Business & workforce",
  },
  {
    id: "schools",
    label: "Schools",
    eyebrow: "LESS ADMIN. MORE LEARNING.",
    title: "A small tap.\nA clearer school day.",
    description:
      "Make attendance easier to record and easier to understand. Connect student cards with school checkpoints, teacher visibility and parent alerts.",
    features: [
      "NFC attendance at checkpoints",
      "Real-time records for teachers",
      "Parent alerts that keep families informed",
    ],
    products: "Aedu + Apcard",
    enquiry: "School solutions",
  },
  {
    id: "properties",
    label: "Properties",
    eyebrow: "A SMARTER WELCOME",
    title: "Give every space\na smarter entrance.",
    description:
      "Connect the entrance to the people who use it. Bring smart door locks, staff cards and access control into a coordinated property solution.",
    features: [
      "RFID smart locks and installation",
      "Staff identification",
      "Connected access management",
    ],
    products: "SekuredRealEstate + Apcard",
    enquiry: "Property access",
  },
] as const;

export const faqs = [
  {
    question: "What does Aorbyte do?",
    answer:
      "Aorbyte Technologies is a Lagos-based NFC and RFID company. We bring hardware and software together for digital identity, school attendance, access control and a developing payments ecosystem.",
  },
  {
    question: "How does an NFC card work?",
    answer:
      "NFC stands for near-field communication. A compatible phone or reader communicates with a nearby card to open a linked profile or trigger a configured action. Device support, permissions and the connected system determine what is available.",
  },
  {
    question: "Can I use Aorbyte for my school or business?",
    answer:
      "Yes—start a conversation about your use case. Aedu focuses on school attendance, SekuredRealEstate supports property access, and Abiosite’s enterprise identity tools are in development. We can discuss the right hardware and scope for your needs.",
  },
  {
    question: "Are all products available today?",
    answer:
      "Our ecosystem is growing in stages. Personal identity and NFC hardware are part of our current offering; enterprise tools and Awallet’s payment capabilities are in development. Contact the team to confirm availability and deployment requirements for your project.",
  },
  {
    question: "Does Aorbyte manufacture chips in Nigeria?",
    answer:
      "Local chip design and manufacturing is our long-term vision, not a current manufacturing claim. We are working toward that ambition by building and deploying solutions, learning from local needs and developing our capabilities.",
  },
];

export const enquiryOptions = [
  "Digital identity",
  "Smart hardware",
  "School solutions",
  "Business & workforce",
  "Payments roadmap",
  "Property access",
  "Partnerships",
  "Something else",
];
