// All copy for the landing page lives here so it can be edited in one place.
// Items in [BRACKETS] were placeholders in the original design — replace them
// with verified details before going live.

export const PRICE = "₹5,000";
export const PRICE_WITH_GST = "₹5,900";

export const brand = {
  name: "Architect's Studio",
  tagline: "The architecture practice of Vibhor Garg",
  monogram: "AS",
};

export const ctaLabel = `Book a consultation — ${PRICE}`;
export const ctaLabelLong = `Book a consultation with Vibhor — ${PRICE}`;

export const hero = {
  eyebrow:
    "For owners of homes, homestays and boutique stays of up to 25 rooms",
  title: "See your property exactly as guests will see it, before you build it.",
  body: "Vibhor Garg has designed hotels for close to 15 years, including large luxury hotel projects. Book a consultation call with him, and find out what your property needs before you spend on construction.",
  note: `30 minutes on video · ${PRICE_WITH_GST} including GST · Bring your floor plan or a few photos of the site`,
  videoCaption:
    "Walkthrough — a hotel room as a 3D render, then the same room after it was built",
};

export const stats = [
  { value: "Close to 15 years", label: "designing hotels" },
  { value: "Luxury hotels", label: "large hotel projects designed" },
  { value: "[NUMBER]", label: "hotel rooms in projects designed — verify before publishing" },
  { value: "1–25 rooms", label: "the properties he now takes on" },
];

export const forYou = {
  title: "This call is for you if:",
  items: [
    "You own a flat, villa, house or piece of land you want to turn into a stay for guests.",
    "You're planning a new build or a renovation in the next 12 months.",
    "You want to know what it will look like before you pay for it.",
  ],
  note: "If you're still deciding whether to build at all, this call will help you decide.",
};

export const about = {
  eyebrow: "Who you'll speak to",
  title: "Close to 15 years of designing hotels. Now for your property.",
  body: "Vibhor Garg is the architect behind Architect's Studio, his architecture practice. For close to 15 years, he has designed hotels, including large luxury hotel projects. In hotels, nothing is decided on site: every room is drawn and seen before construction, because one mistake gets repeated in every room. He now brings that method to properties of 1 to 25 rooms.",
  image: { src: "/images/architect.jpg", alt: "An architect working on construction drawings" },
  projects: [
    {
      type: "Luxury hotel",
      meta: "[CITY] · [ROLE], [NUMBER] rooms",
      image: "/images/project-luxury.jpg",
    },
    { type: "Resort", meta: "[CITY] · [ROLE]", image: "/images/project-resort.jpg" },
    { type: "Boutique hotel", meta: "[CITY] · [ROLE]", image: "/images/project-boutique.jpg" },
  ],
};

export const process = {
  eyebrow: "How you see it before it's built",
  title: "The image you approve is the room you get.",
  body: "A 3D render is a photo-real image of a space, made before anything is built. Vibhor's renders match the finished property because of how they're made.",
  steps: [
    {
      title: "Real measurements",
      body: "Everything is measured from a site visit or your existing drawings.",
    },
    {
      title: "One 3D model",
      body: "The whole property is built as one model from those measurements, with the furniture, fixtures and lights that will really be used.",
    },
    {
      title: "Renders you can change",
      body: "You see every room in photo-real images from that model: light, finishes, furniture. Change anything on screen, where a change costs nothing.",
    },
    {
      title: "Drawings from the same model",
      body: "Your contractor gets construction-ready drawings from that same model, complete enough to price and build from without guessing.",
    },
  ],
};

export const comparison = {
  title: "The render, and the room after it was built.",
  render: { src: "/images/render.jpg", caption: "3D render, before construction" },
  built: { src: "/images/built.jpg", caption: "Built" },
  note: "[PROJECT NAME, CITY] — replace both images with a render and a photo of the same room, from the same angle.",
};

export const walkAway = {
  title: "What you'll walk away with in 30 minutes.",
  columns: [
    {
      title: "Before the call",
      body: "After booking, you'll get a WhatsApp message asking for your floor plan or 4–5 photos of the property, and its location.",
    },
    {
      title: "On the call",
      body: "Vibhor looks at your property with you, tells you what it needs to work as a stay for guests, what to build first, and what the design work would involve.",
    },
    {
      title: "After the call",
      body: "If you want to go ahead, you get a written scope and fee for the design. If not, you leave with everything he told you.",
    },
  ],
};

export const booking = {
  title: "Pick a time with Vibhor.",
  subtitle: `30 minutes on video · ${PRICE_WITH_GST} including GST, paid when you book.`,
  host: "Vibhor Garg · Architect's Studio",
  event: "Property design consultation",
  details: ["30 min · Video call", `${PRICE_WITH_GST} incl. GST · paid at booking`],
  timezone: "Times in India Standard Time",
  slots: ["11:00 am", "12:30 pm", "3:00 pm", "6:30 pm"],
  policy:
    "Before you pay: once you've attended the consultation, the fee is non-refundable. If you can't attend, contact us and a refund request will be reviewed by our team. If a network or technical problem disrupts the call, we'll set up a new one.",
  fineprint: `${PRICE} + 18% GST. You'll get a confirmation on WhatsApp and email with the video link. A GST invoice is sent after payment.`,
};

export const faqs = [
  {
    q: `Why does the consultation cost ${PRICE}?`,
    a: "It's a working session with an architect, about your property. The fee keeps Vibhor's time for owners who are ready to build.",
  },
  {
    q: "What if my property isn't in my city?",
    a: "The call is on video, so it works from anywhere. Site visits for the design work are planned with you.",
  },
  {
    q: "What if I only have land and no drawings?",
    a: "Send the location and a few photos of the plot. That's enough for the call.",
  },
  {
    q: "Can I get a refund?",
    a: "Once you have attended the consultation, the fee is non-refundable. If you can't attend, contact us and your refund request will be reviewed by our team. Refunds are not processed automatically when you cancel.",
  },
  {
    q: "What if the call drops?",
    a: "If a network or technical problem disrupts the call, our team will arrange a callback.",
  },
  {
    q: "Is this a sales call?",
    a: "It's a working call about your property. If you want Vibhor to do the design, he'll tell you what it involves. There's no obligation.",
  },
];

export const finalCta = {
  title: "See it before you build it.",
  body: "30 minutes with an architect who has designed hotels for close to 15 years.",
};

export const footer = {
  legal: "© 2026 Architect's Studio · [REGISTERED ADDRESS] · GSTIN [NUMBER]",
  links: [
    { label: "Terms", href: "/terms" },
    { label: "Privacy policy", href: "/terms#privacy" },
    { label: "Refund policy", href: "/terms#refunds" },
  ],
};

export const tour = [
  { src: "/images/tour-1.jpg", caption: "Suite with a glass-walled bath, drawn and rendered before construction" },
  { src: "/images/tour-2.jpg", caption: "Boutique guest room: warm timber, low light, garden view" },
  { src: "/images/tour-3.jpg", caption: "Pool deck and cabanas, planned around evening light" },
  { src: "/images/tour-4.jpg", caption: "Open living space with a feature timber wall" },
  { src: "/images/tour-5.jpg", caption: "Master bedroom with a tufted headboard and brass lighting" },
  { src: "/images/tour-6.jpg", caption: "Villa with a reflecting pool, seen as guests arrive" },
];
