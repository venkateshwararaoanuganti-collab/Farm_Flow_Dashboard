export const regions = ["Tamil Nadu", "Karnataka", "Kerala", "Andhra Pradesh", "Maharashtra"];
export const cropTypes = ["Rice", "Wheat", "Corn", "Vegetables", "Fruits"];
export const timePeriods = ["Weekly", "Monthly", "Yearly"];

export const summaryCards = {
  totalProduction: { value: "12,450", unit: "Tonnes", change: "+8.2%" },
  supplyEfficiency: { value: "87.3", unit: "%", change: "+2.1%" },
  transportDelay: { value: "1.8", unit: "Days", change: "-0.5" },
  marketDemand: { value: "High", unit: "", change: "Stable" },
};

export const supplyChainStages = [
  { name: "Farm Production", quantity: "12,450 T", status: "Good" as const, updated: "2 hrs ago", icon: "sprout" },
  { name: "Warehouse / Storage", quantity: "9,820 T", status: "Good" as const, updated: "1 hr ago", icon: "warehouse" },
  { name: "Transportation", quantity: "6,340 T", status: "Delay" as const, updated: "30 min ago", icon: "truck" },
  { name: "Market Distribution", quantity: "5,100 T", status: "Low Stock" as const, updated: "15 min ago", icon: "store" },
];

export const productionByRegion = [
  { region: "Tamil Nadu", rice: 3200, wheat: 800, corn: 1500, vegetables: 2100, fruits: 1800 },
  { region: "Karnataka", rice: 2800, wheat: 600, corn: 1200, vegetables: 1900, fruits: 2200 },
  { region: "Kerala", rice: 1500, wheat: 200, corn: 400, vegetables: 2400, fruits: 3100 },
  { region: "Andhra Pradesh", rice: 3500, wheat: 900, corn: 1800, vegetables: 1600, fruits: 1400 },
  { region: "Maharashtra", rice: 2100, wheat: 2800, corn: 2200, vegetables: 1800, fruits: 1600 },
];

export const supplyVsDemand = [
  { month: "Jan", supply: 8200, demand: 7800 },
  { month: "Feb", supply: 7900, demand: 8100 },
  { month: "Mar", supply: 8500, demand: 8300 },
  { month: "Apr", supply: 9100, demand: 8800 },
  { month: "May", supply: 9800, demand: 9200 },
  { month: "Jun", supply: 10200, demand: 10500 },
  { month: "Jul", supply: 11000, demand: 10800 },
  { month: "Aug", supply: 10500, demand: 11200 },
  { month: "Sep", supply: 9800, demand: 9500 },
  { month: "Oct", supply: 10200, demand: 9800 },
  { month: "Nov", supply: 11500, demand: 11000 },
  { month: "Dec", supply: 12450, demand: 12000 },
];

export const transportDelayData = [
  { name: "On Time", value: 62, fill: "hsl(142, 60%, 40%)" },
  { name: "Minor Delay", value: 23, fill: "hsl(38, 92%, 50%)" },
  { name: "Major Delay", value: 10, fill: "hsl(0, 65%, 51%)" },
  { name: "Cancelled", value: 5, fill: "hsl(150, 5%, 45%)" },
];

export const yieldGrowth = [
  { year: "2019", yield: 2800 },
  { year: "2020", yield: 3100 },
  { year: "2021", yield: 3400 },
  { year: "2022", yield: 3200 },
  { year: "2023", yield: 3800 },
  { year: "2024", yield: 4200 },
];

export const recentRecords = [
  { crop: "Rice", region: "Tamil Nadu", quantity: "1,200 T", status: "Delivered", price: "₹2,450/Q", date: "2024-12-10" },
  { crop: "Wheat", region: "Maharashtra", quantity: "850 T", status: "In Transit", price: "₹2,180/Q", date: "2024-12-09" },
  { crop: "Corn", region: "Karnataka", quantity: "620 T", status: "Delivered", price: "₹1,950/Q", date: "2024-12-09" },
  { crop: "Vegetables", region: "Kerala", quantity: "430 T", status: "Delayed", price: "₹3,200/Q", date: "2024-12-08" },
  { crop: "Fruits", region: "Andhra Pradesh", quantity: "780 T", status: "Delivered", price: "₹4,100/Q", date: "2024-12-08" },
  { crop: "Rice", region: "Karnataka", quantity: "960 T", status: "In Transit", price: "₹2,500/Q", date: "2024-12-07" },
  { crop: "Wheat", region: "Tamil Nadu", quantity: "540 T", status: "Delivered", price: "₹2,200/Q", date: "2024-12-07" },
  { crop: "Vegetables", region: "Maharashtra", quantity: "310 T", status: "Delayed", price: "₹3,050/Q", date: "2024-12-06" },
];
