export const branches = [
  {
    id: 1,
    name: "Barbar Downtown",
    address: "120 King St, Downtown",
    phone: "+1 (555) 010-1200",
    hours: "Mon–Sat 9:00–20:00",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80",
  },
  {
    id: 2,
    name: "Barbar Riverside",
    address: "45 Harbor Ave, Riverside",
    phone: "+1 (555) 010-2200",
    hours: "Mon–Sun 10:00–21:00",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80",
  },
  {
    id: 3,
    name: "Barbar Midtown",
    address: "88 Lexington Blvd, Midtown",
    phone: "+1 (555) 010-3200",
    hours: "Tue–Sun 9:00–19:00",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80",
  },
];

export const memberships = [
  {
    id: "silver",
    name: "Silver",
    price: 4900,
    period: "month",
    color: "#9CA3AF",
    benefits: ["10% off services", "Birthday gift", "Priority waitlist"],
  },
  {
    id: "gold",
    name: "Gold",
    price: 9900,
    period: "month",
    color: "#D4AF37",
    popular: true,
    benefits: ["20% off services", "1 free fade / month", "Priority booking", "Exclusive events"],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 16900,
    period: "month",
    color: "#64748B",
    benefits: ["30% off services", "2 free services / month", "VIP queue", "Concierge booking"],
  },
  {
    id: "vip",
    name: "VIP",
    price: 29900,
    period: "month",
    color: "#111827",
    benefits: ["40% off all services", "Unlimited hot towel", "Private suite access", "Personal barber"],
  },
];

export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
  "18:30", "19:00",
];

export const blogPosts = [
  {
    slug: "fade-trends-2026",
    title: "Fade Trends Defining 2026",
    excerpt: "From soft mid fades to architectural crops — the cuts clients are booking now.",
    category: "Styles",
    date: "2026-06-12",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=900&q=80",
    author: "Marcus Reed",
    content: "Modern fades are sharper, softer, and more personalized than ever. At Barbar, we tailor every blend to face shape, hair type, and lifestyle...",
  },
  {
    slug: "hot-towel-ritual",
    title: "The Hot Towel Ritual",
    excerpt: "Why the classic hot towel shave still belongs in a luxury grooming routine.",
    category: "Grooming",
    date: "2026-05-28",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900&q=80",
    author: "Elena Vargas",
    content: "Heat opens the pores, softens the beard, and creates a calm reset between appointments. Our ritual pairs steam with premium oils...",
  },
  {
    slug: "membership-worth",
    title: "Is a Membership Worth It?",
    excerpt: "A clear breakdown of how Gold and Platinum pay for themselves.",
    category: "Membership",
    date: "2026-05-02",
    image: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=900&q=80",
    author: "Barbar Team",
    content: "If you visit twice a month, Gold typically covers itself through discounts and included services. Platinum unlocks VIP queue and private suite access...",
  },
];

export const galleryItems = [
  { id: 1, type: "image", src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80", label: "Classic fade" },
  { id: 2, type: "image", src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80", label: "Beard sculpt" },
  { id: 3, type: "image", src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80", label: "Shop interior" },
  { id: 4, type: "image", src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80", label: "Textured crop" },
  { id: 5, type: "image", src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80", label: "Lounge" },
  { id: 6, type: "image", src: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800&q=80", label: "Before & after" },
];

export const faqs = [
  { q: "How do I book an appointment?", a: "Use Book Now, choose your branch, service, barber, and time — or walk in and join the live queue." },
  { q: "Can I reschedule?", a: "Yes. Reschedule from your customer portal up to 4 hours before your slot." },
  { q: "Do you offer memberships?", a: "Silver, Gold, Platinum, and VIP plans with discounts, free services, and priority booking." },
  { q: "Is there a kids haircut?", a: "Yes — Kids Haircut is available at all branches with patient, kids-friendly barbers." },
  { q: "What payment methods do you accept?", a: "Cards, Apple Pay, Google Pay, wallet balance, and cash at reception." },
];

export const team = [
  { name: "Marcus Reed", role: "Founder & Master Barber", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Elena Vargas", role: "Creative Director", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "James Okonkwo", role: "Head of Operations", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
];

export const queueMock = [
  { id: 1, token: "A12", name: "Noah P.", service: "Signature Fade", status: "serving", wait: 0 },
  { id: 2, token: "A13", name: "Chris L.", service: "Beard Trim", status: "waiting", wait: 12 },
  { id: 3, token: "A14", name: "Omar H.", service: "Hot Towel Shave", status: "waiting", wait: 28 },
  { id: 4, token: "V02", name: "VIP — Darius", service: "Luxury Grooming", status: "priority", wait: 5 },
];

export const customerAppointments = [
  { id: 1, date: "2026-07-18", time: "14:00", service: "Signature Fade", barber: "Leo Martinez", branch: "Downtown", status: "upcoming" },
  { id: 2, date: "2026-07-02", time: "11:30", service: "Beard Sculpt", barber: "Ryan Cole", branch: "Riverside", status: "completed" },
  { id: 3, date: "2026-06-15", time: "16:00", service: "Hot Towel Shave", barber: "Leo Martinez", branch: "Downtown", status: "completed" },
];

export const revenueSeries = [
  { name: "Mon", revenue: 2400, bookings: 18 },
  { name: "Tue", revenue: 3200, bookings: 24 },
  { name: "Wed", revenue: 2800, bookings: 21 },
  { name: "Thu", revenue: 4100, bookings: 31 },
  { name: "Fri", revenue: 5200, bookings: 38 },
  { name: "Sat", revenue: 6800, bookings: 46 },
  { name: "Sun", revenue: 3900, bookings: 28 },
];

export const inventoryItems = [
  { id: 1, name: "Matte Clay", sku: "PR-001", stock: 42, low: 10, price: 2800 },
  { id: 2, name: "Beard Oil", sku: "PR-014", stock: 8, low: 12, price: 3200 },
  { id: 3, name: "Shampoo Pro", sku: "PR-022", stock: 25, low: 15, price: 2400 },
  { id: 4, name: "Disposable Blades", sku: "PR-088", stock: 120, low: 40, price: 900 },
];

export const staffList = [
  { id: 1, name: "Ava Chen", role: "Receptionist", branch: "Downtown", status: "active" },
  { id: 2, name: "Leo Martinez", role: "Barber", branch: "Downtown", status: "active" },
  { id: 3, name: "Samir Ali", role: "Manager", branch: "Riverside", status: "active" },
  { id: 4, name: "Priya Shah", role: "Receptionist", branch: "Midtown", status: "leave" },
];

export const campaigns = [
  { id: 1, name: "Summer Fade Promo", channel: "Email", status: "active", reach: 4200 },
  { id: 2, name: "Birthday Rewards", channel: "SMS", status: "scheduled", reach: 890 },
  { id: 3, name: "VIP Event Invite", channel: "Push", status: "draft", reach: 210 },
];

export const careers = [
  { id: 1, title: "Senior Barber", location: "Downtown", type: "Full-time" },
  { id: 2, title: "Reception Lead", location: "Riverside", type: "Full-time" },
  { id: 3, title: "Marketing Coordinator", location: "Remote / HQ", type: "Hybrid" },
];

export const reviewsMock = [
  { id: 1, name: "Jordan M.", rating: 5, text: "Best fade in the city. Booking is smooth and the lounge feels premium." },
  { id: 2, name: "Alex R.", rating: 5, text: "Hot towel shave was next level. Already on Gold membership." },
  { id: 3, name: "Sam T.", rating: 4, text: "Great barbers, quick queue system, clean shops." },
];
