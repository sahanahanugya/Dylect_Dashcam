export const recordings = [
  { id: "1", date: "2026-02-20", time: "08:32 AM", duration: "5:23", type: "normal", thumbnail: null },
  { id: "2", date: "2026-02-20", time: "09:15 AM", duration: "12:47", type: "emergency", thumbnail: null },
  { id: "3", date: "2026-02-19", time: "06:45 PM", duration: "3:12", type: "normal", thumbnail: null },
  { id: "4", date: "2026-02-19", time: "02:30 PM", duration: "8:56", type: "downloaded", thumbnail: null },
  { id: "5", date: "2026-02-18", time: "11:20 AM", duration: "15:03", type: "emergency", thumbnail: null },
  { id: "6", date: "2026-02-18", time: "07:00 AM", duration: "22:41", type: "normal", thumbnail: null },
  { id: "7", date: "2026-02-17", time: "04:15 PM", duration: "6:38", type: "downloaded", thumbnail: null },
  { id: "8", date: "2026-02-17", time: "10:00 AM", duration: "9:22", type: "normal", thumbnail: null },
];

export const notifications = [
  { id: "1", title: "Firmware Update Available", description: "Version 3.2.1 is ready to install", time: "2 min ago", type: "firmware" as const },
  { id: "2", title: "Storage Almost Full", description: "Your SD card is 92% full. Consider clearing old recordings.", time: "1 hour ago", type: "storage" as const },
  { id: "3", title: "New Dashcam Model", description: "Check out the Dylect Pro X1 with 4K recording.", time: "3 hours ago", type: "promo" as const },
  { id: "4", title: "Emergency Clip Saved", description: "An impact was detected and the clip was saved automatically.", time: "Yesterday", type: "firmware" as const },
  { id: "5", title: "Low Storage Warning", description: "Less than 2GB remaining on your SD card.", time: "2 days ago", type: "storage" as const },
  { id: "6", title: "Seasonal Sale - 30% Off", description: "Get accessories at discounted prices this week.", time: "3 days ago", type: "promo" as const },
];

export const products = [
  { id: "1", name: "Dylect Dashcam Pro", price: 4999, rating: 4.5, category: "featured", image: null },
  { id: "2", name: "Dylect Dashcam Lite", price: 2999, rating: 4.2, category: "featured", image: null },
  { id: "3", name: "Tyre Inflator X200", price: 1999, rating: 4.7, category: "featured", image: null },
  { id: "4", name: "Suction Mount", price: 499, rating: 4.3, category: "accessories", image: null },
  { id: "5", name: "USB-C Cable 2m", price: 299, rating: 4.1, category: "accessories", image: null },
  { id: "6", name: "SD Card 128GB", price: 899, rating: 4.6, category: "accessories", image: null },
  { id: "7", name: "Dashcam Pro X1 4K", price: 7999, rating: 4.8, category: "new", image: null },
  { id: "8", name: "Solar Dash Light", price: 1499, rating: 4.4, category: "new", image: null },
  { id: "9", name: "Portable Fan Mini", price: 799, rating: 4.0, category: "new", image: null },
];

export const dylectProducts = [
  { id: "1", name: "Dashcams", icon: "videocam" as const },
  { id: "2", name: "Tyre Inflators", icon: "speedometer" as const },
  { id: "3", name: "Solar Lights", icon: "sunny" as const },
  { id: "4", name: "Portable Fans", icon: "flash" as const },
];

export const features = [
  { id: "1", title: "ADAS Settings", description: "Lane departure and collision warnings", icon: "shield-checkmark" as const },
  { id: "2", title: "Trip Insights", description: "View driving stats and trip history", icon: "analytics" as const },
  { id: "3", title: "Firmware Updates", description: "Keep your device up to date", icon: "cloud-download" as const },
  { id: "4", title: "Storage Health", description: "Monitor SD card usage and health", icon: "server" as const },
  { id: "5", title: "Emergency Mode", description: "Configure impact detection sensitivity", icon: "warning" as const },
  { id: "6", title: "Video Quality", description: "Adjust resolution and frame rate", icon: "settings" as const },
];
