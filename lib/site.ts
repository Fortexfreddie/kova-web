export const site = {
  name: "Kova",
  legalName: "Kova Digital Market Limited",
  // The site is served on `www` (the apex redirects here), so every canonical,
  // Open Graph, sitemap and structured-data URL must use this host.
  url: "https://www.kovadml.com",
  // App Links and share links must use the `www` host: the Android intent
  // filter in the Flutter app is scoped to www.kovadml.com.
  shareOrigin: "https://www.kovadml.com",
  androidPackage: "com.kovamarketplace.app",
  email: "admin@kovadml.com",
  title: "Student Housing & Campus Marketplace in Nigeria | Kova",
  description:
    "Find student accommodation, furniture and campus essentials in Nigeria. Kova launches in Auchi, Edo State, and expands one campus at a time.",
  instagram: "https://www.instagram.com/kova_dml/",
  instagramHandle: "@kova_dml",
  facebook: "https://www.facebook.com/people/Kova-dml/61575032373022/",
} as const;

export const nav = [
  { label: "How it works", href: "/#app" },
  { label: "Apartments", href: "/#apartments" },
  { label: "Marketplace", href: "/#marketplace" },
  { label: "For agents & vendors", href: "/#merchants" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const productCards = [
  {
    id: "fan",
    name: "Rechargeable Standing Fan",
    category: "Home appliances",
    price: "₦28,500",
    seller: "Campus Essentials Store",
    art: "fan",
  },
  {
    id: "cooker",
    name: "Electric Hot Plate / Cooker",
    category: "Home appliances",
    price: "₦16,000",
    seller: "Campus Essentials Store",
    art: "cooker",
  },
  {
    id: "lamp",
    name: "Reading Light",
    category: "Furniture & decor",
    price: "₦9,500",
    seller: "Study room finds",
    art: "lamp",
  },
  {
    id: "desk",
    name: "Foldable Study Desk",
    category: "Furniture & decor",
    price: "₦22,000",
    seller: "Campus furniture hub",
    art: "desk",
  },
] as const;

export const journeySteps = [
  {
    id: "find",
    title: "Discover",
    body: "Find apartments, products, vendors and what you need around campus with filters tailored to student budgets and locations.",
  },
  {
    id: "furnish",
    title: "Furnish",
    body: "Pick up fans, study desks, gas cookers, reading lights, and textbooks from fellow students or nearby shops.",
  },
  {
    id: "ask",
    title: "Connect",
    body: "Connect with agents, vendors and sellers directly using secure in-app messaging to verify details and inspect before payment.",
  },
  {
    id: "keep",
    title: "Buy or rent",
    body: "Take the next step and get what you need with confidence, trackable transactions, and mutual accountability.",
  },
] as const;

export const faqs = [
  {
    q: "What is Kova?",
    a: "Kova is a student-focused marketplace and discovery platform connecting students, property agents and vendors in one centralized place.",
  },
  {
    q: "What can students find on Kova?",
    a: "Students can discover apartments, products, vendors and essentials around campus, ranging from self-contained rooms and flats to study desks, appliances, and daily student needs.",
  },
  {
    q: "Can property agents list apartments?",
    a: "Yes. Kova is designed to help property agents put their listings in front of students actively looking for apartments, with direct chat inquiry and verified listing capabilities.",
  },
  {
    q: "Can vendors sell products?",
    a: "Yes. Vendors can use Kova to showcase products to students who are ready to buy and expand their local campus customer base.",
  },
  {
    q: "Is Kova free to use?",
    a: "Yes. Browsing listings, chatting with agents and vendors, and using Kova to find what you need around campus is free for students. Agents and vendors can list on Kova too; there is no subscription to get started.",
  },
  {
    q: "How do I know a listing or vendor is genuine?",
    a: "Verified listings and profiles carry a verification badge after the agent or vendor confirms their identity and contact details. Still inspect the property or item in person, and keep every conversation in the Kova chat so there is a record of what was agreed.",
  },
  {
    q: "How do I avoid rental scams?",
    a: "Inspect before you pay, confirm the rent and any fees in writing, and keep chats and payments inside Kova so your receipt stays in your history. If anyone asks you to pay outside the app or refuses an inspection, report it to admin@kovadml.com.",
  },
  {
    q: "Which campuses and cities does Kova cover?",
    a: "Kova launches around Auchi, Edo State, and is built to expand one campus at a time as property agents and vendors join. Tell us your school and we will let you know when Kova opens there.",
  },
  {
    q: "How do property agents and vendors get listed?",
    a: "Get in touch as an agent or vendor and we will help you set up your profile, add your apartments or products, and show you how student inquiries arrive in the app. Verified agents get priority placement in searches.",
  },
  {
    q: "Can students sell their own items on Kova?",
    a: "Yes. Students can list items they no longer need, such as textbooks, fans, study desks, and small appliances, and reach other students nearby instead of selling off campus.",
  },
  {
    q: "When is the Kova app launching?",
    a: "Kova is launching soon on both iOS and Android. We're putting the finishing touches on the mobile marketplace experience. Follow us on Instagram (@kova_dml) and Facebook to get notified the exact day downloads open.",
  },
] as const;

