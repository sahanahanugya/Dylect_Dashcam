export const recordings = [
  { id: "1", date: "2026-02-24", time: "09:15 AM", duration: "5:23", type: "normal", camera: "front" },
  { id: "2", date: "2026-02-24", time: "08:32 AM", duration: "12:47", type: "emergency", camera: "front" },
  { id: "3", date: "2026-02-24", time: "07:45 AM", duration: "3:12", type: "normal", camera: "rear" },
  { id: "4", date: "2026-02-23", time: "07:00 PM", duration: "8:56", type: "downloaded", camera: "front" },
  { id: "5", date: "2026-02-23", time: "04:30 PM", duration: "15:03", type: "emergency", camera: "front" },
  { id: "6", date: "2026-02-23", time: "02:15 PM", duration: "22:41", type: "normal", camera: "rear" },
  { id: "7", date: "2026-02-22", time: "06:45 PM", duration: "6:38", type: "downloaded", camera: "front" },
  { id: "8", date: "2026-02-22", time: "10:00 AM", duration: "9:22", type: "normal", camera: "front" },
  { id: "9", date: "2026-02-21", time: "05:30 PM", duration: "4:15", type: "normal", camera: "rear" },
  { id: "10", date: "2026-02-21", time: "08:00 AM", duration: "18:33", type: "emergency", camera: "front" },
];

export const notifications = [
  { id: "1", title: "Firmware Update Available", description: "Version 3.2.1 is ready to install", time: "2 min ago", type: "firmware" as const, route: "/feature/firmware" },
  { id: "2", title: "Storage Almost Full", description: "Your SD card is 92% full. Consider clearing old recordings.", time: "1 hour ago", type: "storage" as const, route: "/feature/storage" },
  { id: "3", title: "New Dashcam Model", description: "Check out the Dylect Pro X1 with 4K recording.", time: "3 hours ago", type: "promo" as const, route: "/product/7" },
  { id: "4", title: "Impact Detected", description: "An impact was detected and the clip was saved automatically.", time: "Yesterday", type: "firmware" as const, route: "/feature/emergency" },
  { id: "5", title: "Low Storage Warning", description: "Less than 2GB remaining on your SD card.", time: "2 days ago", type: "storage" as const, route: "/feature/storage" },
  { id: "6", title: "Seasonal Sale - 30% Off", description: "Get accessories at discounted prices this week.", time: "3 days ago", type: "promo" as const, route: null },
];

export const products = [
  { id: "1", name: "Dylect Sense Classic", price: 2499, originalPrice: 4999, rating: 4.5, category: "featured", image: "https://dylect.in/cdn/shop/files/1C_b7473f6a-d65a-46b7-aa85-a2a82be5821d.jpg?v=1766407672&width=460", description: "Single Channel Full HD dashcam with wide-angle lens, night vision, and loop recording. Built-in G-sensor for automatic emergency recording.", specs: ["1080p Full HD", "170° Wide Angle", "Night Vision", "G-Sensor", "Loop Recording", "32GB Storage"] },
  { id: "2", name: "Dylect Sense 4K Max", price: 9999, originalPrice: 17999, rating: 4.8, category: "featured", image: "https://dylect.in/cdn/shop/files/2C_7410c4a0-916f-403b-9755-cfd437bc924b.jpg?v=1766407747&width=460", description: "Two Channel 4K Ultra HD dashcam with dual recording, ADAS, and wide-angle lens. Premium dashcam for complete coverage.", specs: ["4K Ultra HD", "Dual Channel", "ADAS", "170° Wide Angle", "Night Vision", "G-Sensor", "Loop Recording"] },
  { id: "3", name: "Dylect AIR Dash Tyre Inflator", price: 1799, originalPrice: 4999, rating: 4.7, category: "featured", image: "https://dylect.in/cdn/shop/files/air_dash_DP_1_1.jpg?v=1766473133&width=460", description: "Portable digital tyre inflator with 5000 mAh battery, auto-shutoff, LED light, and preset pressure options for cars and bikes.", specs: ["150 PSI Max", "5000 mAh Battery", "Digital Display", "Auto Shutoff", "LED Light", "Portable"] },
  { id: "4", name: "Dylect Turbo Port 200", price: 1899, originalPrice: 4999, rating: 4.3, category: "accessories", image: "https://dylect.in/cdn/shop/files/1_fd1a96c3-7407-483a-b9ab-51dfc4680116.jpg?v=1734421823&width=460", description: "Compact tyre inflator with digital display and auto-shutoff. Perfect for everyday use.", specs: ["Digital Display", "Auto Shutoff", "Compact Design", "12V DC Power"] },
  { id: "5", name: "Dylect Turbo Smart 400", price: 1599, originalPrice: 2999, rating: 4.1, category: "accessories", image: "https://dylect.in/cdn/shop/files/Turbo_Power_Smart_400__INFO_-7.jpg?v=1740058133&width=460", description: "Smart tyre inflator with preset pressure memory and fast inflation technology.", specs: ["Smart Preset", "Fast Inflation", "Digital Display", "Portable"] },
  { id: "6", name: "Dylect Eco Solar Wall Light", price: 399, originalPrice: 699, rating: 4.6, category: "accessories", image: "https://dylect.in/cdn/shop/files/HSGT83D20D-01_61cf251a-d569-427a-a415-81453af099f4.jpg?v=1734515889&width=460", description: "Solar-powered LED wall sensor light with motion detection. No wiring required, auto on/off.", specs: ["Solar Powered", "Motion Sensor", "LED Light", "Weatherproof", "No Wiring"] },
  { id: "7", name: "Dylect Sense 4K Ultra", price: 12999, originalPrice: 21999, rating: 4.8, category: "new", image: "https://dylect.in/cdn/shop/files/3C.jpg?v=1770617222&width=460", description: "Premium 4K Ultra HD three-channel dashcam with front, rear and cabin recording, ADAS, GPS tracking, and Wi-Fi connectivity.", specs: ["4K Ultra HD", "Three Channel", "ADAS", "GPS Tracking", "Wi-Fi", "G-Sensor", "Night Vision"] },
  { id: "8", name: "Dylect Eco Solar Flood Light 60W", price: 1599, originalPrice: 3199, rating: 4.4, category: "new", image: "https://dylect.in/cdn/shop/files/60WSolarPanelinfographic-01.jpg?v=1762499011&width=460", description: "60W solar-powered flood light with remote control, dusk to dawn automation, and weatherproof design.", specs: ["60W Solar", "Remote Control", "Dusk to Dawn", "Weatherproof", "No Wiring"] },
  { id: "9", name: "Dylect Briza Pod Fan", price: 2199, originalPrice: 3999, rating: 4.5, category: "new", image: "https://dylect.in/cdn/shop/files/1_46e9f310-e101-4b04-b63d-a77b7cb12bd5.jpg?v=1734439237&width=460", description: "Portable rechargeable BLDC fan with 3 speed settings, quiet operation, and up to 10 hours runtime on a single charge.", specs: ["BLDC Motor", "3 Speeds", "Rechargeable", "Quiet Operation", "Portable", "10hr Runtime"] },
];

export const dylectProducts = [
  { id: "1", name: "Dashcams", icon: "videocam" as const },
  { id: "2", name: "Tyre Inflators", icon: "speedometer" as const },
  { id: "3", name: "Solar Lights", icon: "sunny" as const },
  { id: "4", name: "Portable Fans", icon: "flash" as const },
];

export const features = [
  { id: "adas", title: "ADAS Settings", description: "Lane departure and collision warnings", icon: "shield-checkmark" as const },
  { id: "trips", title: "Trip Insights", description: "View driving stats and trip history", icon: "analytics" as const },
  { id: "firmware", title: "Firmware Updates", description: "Keep your device up to date", icon: "cloud-download" as const },
  { id: "storage", title: "Storage Health", description: "Monitor SD card usage and health", icon: "server" as const },
  { id: "emergency", title: "Emergency Mode", description: "Configure impact detection sensitivity", icon: "warning" as const },
  { id: "quality", title: "Video Quality", description: "Adjust resolution and frame rate", icon: "settings" as const },
];

export const mockDevices = [
  { id: "d1", name: "Dylect Dashcam Pro", model: "DC-PRO-2026", signal: "strong" },
  { id: "d2", name: "Dylect Dashcam Lite", model: "DC-LITE-2025", signal: "medium" },
  { id: "d3", name: "Dylect Pro X1 4K", model: "DC-X1-4K", signal: "weak" },
];

export const mockOrders = [
  { id: "ORD-20261024", date: "2026-01-15", items: "Dylect Sense Classic", total: 2499, status: "Delivered" },
  { id: "ORD-20261032", date: "2026-01-28", items: "Turbo Port 200, Turbo Smart 400", total: 3498, status: "Delivered" },
  { id: "ORD-20261055", date: "2026-02-10", items: "Eco Solar Wall Light", total: 399, status: "In Transit" },
];

export const tripData = [
  { id: "1", date: "2026-02-24", distance: "32.5 km", duration: "45 min", avgSpeed: "43 km/h", maxSpeed: "78 km/h" },
  { id: "2", date: "2026-02-23", distance: "18.2 km", duration: "28 min", avgSpeed: "39 km/h", maxSpeed: "65 km/h" },
  { id: "3", date: "2026-02-22", distance: "54.8 km", duration: "1h 12min", avgSpeed: "46 km/h", maxSpeed: "92 km/h" },
  { id: "4", date: "2026-02-21", distance: "12.1 km", duration: "22 min", avgSpeed: "33 km/h", maxSpeed: "55 km/h" },
];
