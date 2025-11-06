export const mockWasteReports = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=400",
    type: "Plastic",
    status: "collected" as const,
    location: "Marina Bay",
    credits: 10,
    date: "2025-11-05"
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=400",
    type: "Fishing Nets",
    status: "recycled" as const,
    location: "Harbor Point",
    credits: 25,
    date: "2025-11-03"
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400",
    type: "Glass",
    status: "pending" as const,
    location: "Beach Resort",
    credits: 0,
    date: "2025-11-06"
  },
];

export const mockCleanupEvents = [
  {
    id: "1",
    title: "Beach Cleanup Drive",
    location: "Santa Monica Beach",
    date: "2025-11-15",
    participants: 45,
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=600"
  },
  {
    id: "2",
    title: "Harbor Waste Collection",
    location: "San Diego Harbor",
    date: "2025-11-20",
    participants: 32,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
  },
  {
    id: "3",
    title: "Coastal Restoration",
    location: "Laguna Beach",
    date: "2025-11-25",
    participants: 28,
    image: "https://images.unsplash.com/photo-1583483425010-c566431a7710?w=600"
  },
];

export const mockLeaderboard = [
  { rank: 1, name: "Sarah Ocean", avatar: "SO", credits: 2580, reports: 145 },
  { rank: 2, name: "Mike Waters", avatar: "MW", credits: 2340, reports: 132 },
  { rank: 3, name: "Elena Marine", avatar: "EM", credits: 2100, reports: 118 },
  { rank: 4, name: "David Coast", avatar: "DC", credits: 1890, reports: 105 },
  { rank: 5, name: "Lisa Wave", avatar: "LW", credits: 1650, reports: 92 },
];

export const mockTransactions = [
  { id: "1", type: "Earned", amount: 10, description: "Waste Report Submitted", date: "2025-11-05" },
  { id: "2", type: "Earned", amount: 25, description: "Cleanup Event Completed", date: "2025-11-03" },
  { id: "3", type: "Redeemed", amount: -50, description: "Eco Store Voucher", date: "2025-11-01" },
  { id: "4", type: "Donated", amount: -20, description: "Ocean Conservation Fund", date: "2025-10-28" },
];

export const mockProducts = [
  {
    id: "1",
    name: "Recycled Water Bottle",
    price: 25,
    impact: "High",
    material: "Ocean Plastic",
    image: "recycled-bottle"
  },
  {
    id: "2",
    name: "Eco Tote Bag",
    price: 35,
    impact: "Medium",
    material: "Recycled Fishing Nets",
    image: "recycled-bag"
  },
  {
    id: "3",
    name: "Outdoor Chair",
    price: 120,
    impact: "High",
    material: "Recycled Plastic",
    image: "recycled-furniture"
  },
];

export const mockBadges = [
  { id: "1", name: "First Report", icon: "🌊", unlocked: true },
  { id: "2", name: "10 Reports", icon: "⭐", unlocked: true },
  { id: "3", name: "Event Participant", icon: "🤝", unlocked: true },
  { id: "4", name: "50 Reports", icon: "🏆", unlocked: false },
  { id: "5", name: "Ocean Guardian", icon: "👑", unlocked: false },
  { id: "6", name: "100 Reports", icon: "💎", unlocked: false },
];
