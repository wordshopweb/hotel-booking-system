export type Room = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  description: string;
  features: string[];
  images: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  social: { label: string; href: string }[];
};

export type Brand = {
  name: string;
  logo: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: string;
};

export type StatItem = {
  label: string;
  value: number;
  suffix?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  content: string;
};

export const rooms: Room[] = [
  {
    id: "azure-suite",
    name: "Azure Suite",
    tagline: "Ocean-view comfort with premium amenities",
    price: 320,
    description:
      "Relax in a luxurious suite with expansive ocean views, a private seating area, and curated in-room experiences.",
    features: ["King size bed", "Private balcony", "Spa-grade bath", "Room service"],
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "garden-room",
    name: "Garden Room",
    tagline: "Serene garden views with an intimate atmosphere",
    price: 245,
    description:
      "Enjoy refined hospitality in a bright room overlooking lush gardens, complete with modern comforts and warm finishes.",
    features: ["Queen bed", "Garden access", "Mini bar", "High-speed Wi-Fi"],
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1533777324565-a040eb52fac2?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "urban-escape",
    name: "Urban Escape",
    tagline: "A modern retreat for city explorers",
    price: 280,
    description:
      "A sleek, contemporary suite designed for travelers seeking style, convenience, and a polished city stay.",
    features: ["City skyline view", "Espresso machine", "Smart lighting", "Fitness access"],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    ],
  },
];

export const highlights = [
  {
    title: "Luxury hospitality",
    description: "Curated experiences that feel personal, calm, and beautifully designed.",
  },
  {
    title: "Modern gourmet dining",
    description: "Seasonal menus, open-air dining, and locally sourced ingredients.",
  },
  {
    title: "Wellness sanctuary",
    description: "A spa, pool, and quiet spaces crafted for true relaxation.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Ava Thompson",
    role: "Travel influencer",
    quote:
      "Azure Shores made our anniversary stay unforgettable. Every detail felt effortless and luxurious.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Marcus Lee",
    role: "Executive traveler",
    quote:
      "A flawless hotel with attentive service, modern rooms, and a peaceful waterfront setting.",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Elena Brooks",
    role: "Wellness coach",
    quote:
      "The spa and dining were exceptional. The calm design and premium amenities felt like a true retreat.",
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80",
  },
];

export const team: TeamMember[] = [
  {
    name: "Isla Morgan",
    role: "General Manager",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
    social: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "X", href: "https://x.com" },
    ],
  },
  {
    name: "Noah Sullivan",
    role: "Executive Chef",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    social: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
  {
    name: "Mia Alvarez",
    role: "Spa Director",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    social: [
      { label: "X", href: "https://x.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

export const brands: Brand[] = [
  {
    name: "VoyageCo",
    logo: "https://images.unsplash.com/photo-1531518327417-42d1a66d36a0?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "CloudStay",
    logo: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "AeroLux",
    logo: "https://images.unsplash.com/photo-1518424694292-0a3da5a5f19e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Harborline",
    logo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "TerraStay",
    logo: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
  },
];

export const features: Feature[] = [
  {
    title: "Flexible travel plans",
    description: "Easy booking, simple changes, and no hidden fees for every stay.",
    icon: "✈️",
  },
  {
    title: "Boutique design experiences",
    description: "Calm, premium interiors built for relaxation and modern travelers.",
    icon: "🛋️",
  },
  {
    title: "24/7 guest service",
    description: "Dedicated support, local recommendations, and concierge-level hospitality.",
    icon: "💬",
  },
];

export const stats: StatItem[] = [
  { label: "Bookings delivered", value: 3200, suffix: "+" },
  { label: "Five-star reviews", value: 1280, suffix: "+" },
  { label: "Trusted guests", value: 2500, suffix: "+" },
];

export const faqs: FaqItem[] = [
  {
    question: "Can I change my booking date after reservation?",
    answer: "Yes. Most reservations are flexible and can be updated through our contact team, depending on the room type and arrival date.",
  },
  {
    question: "Do you offer airport transfers?",
    answer: "Absolutely. Ask our concierge for tailored airport pickup and private transport options during your stay.",
  },
  {
    question: "What is included in the room rate?",
    answer: "Room rates include premium bedding, high-speed Wi-Fi, daily breakfast options, and access to our wellness amenities.",
  },
  {
    question: "Can I book group stays or events?",
    answer: "Yes, we support group bookings and event planning with specialized catering, meeting space, and hospitality services.",
  },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-a-relaxing-stay",
    title: "Designing a Relaxing Stay",
    excerpt: "How thoughtful spaces and natural materials create better rest for every guest.",
    date: "April 15, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    content:
      "A beautiful hotel stay starts with intention. We design each suite with textures, light, and sustainable materials that help travelers unwind. From calming amenities to locally inspired cuisine, every detail is crafted to simplify your journey and restore your energy.",
  },
  {
    slug: "wellness-routines-on-the-road",
    title: "Wellness Routines On the Road",
    excerpt: "Simple rituals that keep your energy balanced while you travel.",
    date: "April 10, 2026",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    content:
      "Travel can be restorative when you build small habits into your day. Start with hydration, stretch by the window with a view, and choose nourishing food that supports the pace of your itinerary. Our hotel offers wellness experiences that make this effortless.",
  },
  {
    slug: "top-coastal-stays-for-2026",
    title: "Top Coastal Stays for 2026",
    excerpt: "The best beachfront hotels for an elevated getaway this year.",
    date: "April 20, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    content:
      "Discover the coastal stays that combine modern design, stunning views, and thoughtful service. From quiet retreats to vibrant seaside escapes, these hotel picks help you make the most of every shore-side moment.",
  },
  {
    slug: "choose-the-perfect-hotel-room",
    title: "How to Choose the Perfect Hotel Room",
    excerpt: "A guide to matching your travel style with the right suite.",
    date: "April 22, 2026",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80",
    content:
      "Selecting the right room is about more than views. Think about your priorities—comfort, work space, wellness, and dining access—then choose a room that supports your stay with thoughtful details and flexible amenities.",
  },
];
