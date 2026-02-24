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
  { id: "1", name: "Dylect Dashcam Pro", price: 4999, rating: 4.5, category: "featured", description: "Full HD 1080p dashcam with wide-angle lens, night vision, and loop recording. Built-in G-sensor for automatic emergency recording.", specs: ["1080p Full HD", "170° Wide Angle", "Night Vision", "G-Sensor", "Loop Recording", "32GB Storage"] },
  { id: "2", name: "Dylect Dashcam Lite", price: 2999, rating: 4.2, category: "featured", description: "Compact dashcam with 720p recording, easy installation, and essential safety features for everyday driving.", specs: ["720p HD", "140° Wide Angle", "Parking Mode", "16GB Storage"] },
  { id: "3", name: "Tyre Inflator X200", price: 1999, rating: 4.7, category: "featured", description: "Portable digital tyre inflator with auto-shutoff, LED light, and preset pressure options for cars and bikes.", specs: ["150 PSI Max", "Digital Display", "Auto Shutoff", "LED Light", "12V DC Power"] },
  { id: "4", name: "Suction Mount", price: 499, rating: 4.3, category: "accessories", description: "Heavy-duty suction cup mount compatible with all Dylect dashcams. 360° rotation with adjustable arm.", specs: ["360° Rotation", "Heavy Duty Suction", "Universal Fit"] },
  { id: "5", name: "USB-C Cable 2m", price: 299, rating: 4.1, category: "accessories", description: "Premium braided USB-C cable for reliable power delivery to your dashcam. 2-meter length for flexible installation.", specs: ["2m Length", "Braided Cable", "Fast Charging", "USB-C"] },
  { id: "6", name: "SD Card 128GB", price: 899, rating: 4.6, category: "accessories", description: "High-endurance microSD card optimized for continuous dashcam recording with up to 20,000 hours of write capacity.", specs: ["128GB Capacity", "Class 10", "High Endurance", "Read 100MB/s"] },
  { id: "7", name: "Dashcam Pro X1 4K", price: 7999, rating: 4.8, category: "new", description: "Premium 4K Ultra HD dashcam with dual-channel recording, ADAS, GPS tracking, and cloud connectivity.", specs: ["4K Ultra HD", "Dual Channel", "ADAS", "GPS Tracking", "Wi-Fi", "Cloud Storage", "256GB Support"] },
  { id: "8", name: "Solar Dash Light", price: 1499, rating: 4.4, category: "new", description: "Solar-powered LED dashboard light with ambient glow and anti-theft flash. No wiring required.", specs: ["Solar Powered", "LED Ambient", "Anti-Theft Flash", "No Wiring"] },
  { id: "9", name: "Portable Fan Mini", price: 799, rating: 4.0, category: "new", description: "Compact USB-powered car fan with 3 speed settings and quiet operation. Clips to air vent or dashboard.", specs: ["3 Speeds", "USB Powered", "Quiet Operation", "Clip Mount"] },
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
  { id: "ORD-20261024", date: "2026-01-15", items: "Dylect Dashcam Pro", total: 4999, status: "Delivered" },
  { id: "ORD-20261032", date: "2026-01-28", items: "Suction Mount, USB-C Cable", total: 798, status: "Delivered" },
  { id: "ORD-20261055", date: "2026-02-10", items: "SD Card 128GB", total: 899, status: "In Transit" },
];

export const tripData = [
  { id: "1", date: "2026-02-24", distance: "32.5 km", duration: "45 min", avgSpeed: "43 km/h", maxSpeed: "78 km/h" },
  { id: "2", date: "2026-02-23", distance: "18.2 km", duration: "28 min", avgSpeed: "39 km/h", maxSpeed: "65 km/h" },
  { id: "3", date: "2026-02-22", distance: "54.8 km", duration: "1h 12min", avgSpeed: "46 km/h", maxSpeed: "92 km/h" },
  { id: "4", date: "2026-02-21", distance: "12.1 km", duration: "22 min", avgSpeed: "33 km/h", maxSpeed: "55 km/h" },
];
