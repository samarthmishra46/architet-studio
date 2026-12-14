// Copy for the main website (Home, About, Services, Process, Book, Terms).
// The ad landing page at /consultation keeps its own copy in content.ts.
// Items in [BRACKETS] are placeholders — replace them with verified details
// before going live.

import { PRICE, PRICE_WITH_GST } from "./content";

export const BOOK_HREF = "/book";
export const LANDING_HREF = "/consultation";

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
];

export const contact = {
  email: "[EMAIL]",
  phone: "[PHONE]",
  address: "[REGISTERED ADDRESS]",
};

/* ---------------- Home ---------------- */

export const home = {
  hero: {
    eyebrow: "For owners of Airbnbs, homestays and boutique stays of up to 25 rooms",
    title: "See your property exactly as guests will see it, before you build it.",
    body: "Architect's Studio is the architecture practice of Vibhor Garg, who has designed hotels for close to 15 years. He now plans smaller properties the way hotels are planned: every room drawn and seen before construction starts.",
    note: `A 30-minute video call · ${PRICE} + GST (${PRICE_WITH_GST}) · Send your floor plan or photos before the call`,
  },
  creds: [
    { value: "Close to 15 years", label: "designing hotels" },
    { value: "Luxury hotels", label: "large hotel projects designed" },
    { value: "1–25 rooms", label: "the properties the studio now takes on" },
    { value: "One 3D model", label: "gives both the render and the drawings" },
  ],
  problem: {
    eyebrow: "Why small properties go over budget",
    title: "Most owners see the room for the first time after they've paid for it.",
    usual: {
      title: "How most stays get built",
      steps: [
        "Save a folder of Pinterest pictures.",
        "Hand them to a contractor and take a quote.",
        "See the finished room. If the photos look flat, repaint, re-light and refurnish: pay for the room twice.",
      ],
    },
    hotel: {
      title: "How hotels get built",
      steps: [
        "Measure the space exactly.",
        "Draw and see every room in 3D, and change it on screen, where a change costs nothing.",
        "Build once, from drawings complete enough to price without guessing.",
      ],
    },
  },
  audience: {
    eyebrow: "Who it's for",
    title: "Hotel-grade planning, sized for your property.",
    items: [
      {
        title: "Airbnb and homestay owners",
        body: "Turning a flat, villa or family home into a stay that wins the booking on its photos.",
      },
      {
        title: "Boutique stays of 6–25 rooms",
        body: "Guest routes, staff routes, kitchen size and phasing, planned the way a hotel is, so the first rooms can earn while the rest are built.",
      },
      {
        title: "Wellness centres and offices",
        body: "Coming soon. Spaces that work on a busy day, not only in photos.",
        soon: true,
      },
    ],
  },
  gallery: {
    eyebrow: "Seen before they were built",
    title: "Rooms drawn and rendered before construction.",
    items: [
      { src: "/images/tour-2.jpg", caption: "Boutique guest room: warm timber, low light, garden view" },
      { src: "/images/tour-1.jpg", caption: "Suite with a glass-walled bath" },
      { src: "/images/tour-3.jpg", caption: "Pool deck and cabanas, planned around evening light" },
    ],
  },
  cta: {
    title: "See it before you build it.",
    body: "A 30-minute consultation with an architect who has designed hotels for close to 15 years.",
  },
};

/* ---------------- About ---------------- */

export const aboutPage = {
  eyebrow: "About",
  title: "Close to 15 years of designing hotels. Now for your property.",
  lead: "Vibhor Garg is the architect behind Architect's Studio. For close to 15 years he has designed hotels, including large luxury hotel projects.",
  paragraphs: [
    "In a hotel, nothing is decided on site. Every room, every light and every tile is drawn and seen before construction starts, because one mistake gets repeated in every room, and a hotel can't afford to open late.",
    "Architect's Studio brings that same method to properties of 1 to 25 rooms: Airbnbs, homestays and boutique stays. Owners see each room in a photo-real 3D render, change it on screen, and get drawings their contractor can build from.",
  ],
  image: { src: "/images/architect.jpg", alt: "An architect working on construction drawings" },
  principlesTitle: "How Vibhor works",
  principles: [
    {
      title: "The brief comes first",
      body: "Every design starts from how you will use and rent the space, and is checked back against it.",
    },
    {
      title: "Designed for guests and staff",
      body: "A route for guests and a route for housekeeping, planned from the start.",
    },
    {
      title: "No surprises on site",
      body: "Decisions are made on screen, before money is spent on construction.",
    },
    {
      title: "Drawings that build",
      body: "Complete enough that every contractor quotes for the same thing.",
    },
  ],
  workTitle: "Hotel work",
  workNote: "Project names, cities and roles to be confirmed before publishing.",
};

/* ---------------- Services ---------------- */

export const servicesPage = {
  eyebrow: "Services",
  title: "Three things, done the way hotels do them.",
  lead: "Every project starts with a consultation. After it, you receive a written scope and fee for the work your property needs.",
  items: [
    {
      title: "Architectural design",
      body: "The layout and concept for a new build or a renovation.",
      points: [
        "Space planning for guest rooms, bathrooms and common areas",
        "Separate guest and staff routes",
        "A plan for the whole property, phased if needed",
      ],
      why: "Gets the layout right before money goes into civil work.",
      image: { src: "/images/tour-6.jpg", alt: "A villa with a reflecting pool" },
    },
    {
      title: "3D renders",
      body: "Photo-real images of each space, made before anything is built.",
      points: [
        "From the angles your listing photos will use",
        "Real tiles, fabrics and lights, not stock inspiration",
        "Changes made on screen until you approve",
      ],
      why: "You decide faster, and can use the images to pre-market the stay.",
      image: { src: "/images/render.jpg", alt: "A 3D render of a guest room" },
    },
    {
      title: "Construction-ready drawings",
      body: "Drawings your contractor can price and build from, without guessing.",
      points: [
        "Made from the same 3D model as the renders",
        "Finishes, lighting and fixtures specified",
        "One set every contractor can quote against",
      ],
      why: "Fewer site surprises, cleaner quotes, less rework.",
      image: { src: "/images/architect.jpg", alt: "Construction drawings on a desk" },
    },
  ],
  cta: {
    title: "Not sure what your property needs?",
    body: "That's what the consultation is for.",
  },
};

/* ---------------- Process ---------------- */

export const processPage = {
  eyebrow: "Process",
  title: "From your brief to drawings you can build from.",
  lead: "Five steps, in the order a hotel is planned. Nothing is built until you have seen it and approved it.",
  steps: [
    {
      title: "Consultation",
      body: "A 30-minute video call. Vibhor looks at your floor plan or photos, tells you what the property needs and what to build first, and what the design work would involve.",
    },
    {
      title: "Brief and measurements",
      body: "If you go ahead, you agree a written scope and fee. Your property is measured, from a site visit or your existing drawings, and your brief is written down.",
    },
    {
      title: "One 3D model",
      body: "Vibhor builds one model of your property at its real measurements, with the materials, fixtures and lights that will actually be used.",
    },
    {
      title: "Renders and changes",
      body: "You see each room as a 3D render and ask for changes on screen, where a change costs nothing, until you approve.",
    },
    {
      title: "Construction-ready drawings",
      body: "The drawings come from the same model, so your contractor builds exactly the room you approved.",
    },
  ],
};

/* ---------------- Book ---------------- */

export const bookPage = {
  eyebrow: "Book a consultation",
  title: "A working call about your property.",
  lead: "Send your floor plan or a few photos before the call. On the call, Vibhor tells you what your property needs, what to build first, and what the design work would involve.",
  facts: [
    { term: "Length", detail: "30 minutes, on video" },
    { term: "Fee", detail: `${PRICE} + 18% GST (${PRICE_WITH_GST}), paid when you book` },
    { term: "Before", detail: "A WhatsApp message asking for your floor plan or 4–5 photos, and the location" },
    { term: "After", detail: "If you want to go ahead, a written scope and fee for the design" },
  ],
};
