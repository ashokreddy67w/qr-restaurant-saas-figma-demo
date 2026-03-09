// Mock data for QR-Based Multi-Restaurant Ordering Platform

export const mockRestaurants = [
  {
    id: "1",
    name: "The Spice Garden",
    location: "Mumbai, Andheri West",
    city: "Mumbai",
    area: "Andheri West",
    slug: "spice-garden",
    platformUrl: "https://order.platform.com/spice-garden",
    customDomain: "order.spicegarden.com",
    status: "active" as const,
    addedDate: "2026-01-15",
    owner: "Rajesh Mehta",
    email: "rajesh@spicegarden.com",
    phone: "+91 98765 43210",
    tables: 12,
    todayOrders: 47,
  },
  {
    id: "2",
    name: "Pasta Paradise",
    location: "Bangalore, Koramangala",
    city: "Bangalore",
    area: "Koramangala",
    slug: "pasta-paradise",
    platformUrl: "https://order.platform.com/pasta-paradise",
    customDomain: "",
    status: "active" as const,
    addedDate: "2026-01-22",
    owner: "Priya Sharma",
    email: "priya@pastaparadise.com",
    phone: "+91 87654 32109",
    tables: 8,
    todayOrders: 31,
  },
  {
    id: "3",
    name: "Burger Barn",
    location: "Delhi, Connaught Place",
    city: "Delhi",
    area: "Connaught Place",
    slug: "burger-barn",
    platformUrl: "https://order.platform.com/burger-barn",
    customDomain: "order.burgerbarn.in",
    status: "inactive" as const,
    addedDate: "2026-02-05",
    owner: "Vikram Singh",
    email: "vikram@burgerbarn.com",
    phone: "+91 76543 21098",
    tables: 15,
    todayOrders: 0,
  },
  {
    id: "4",
    name: "Sushi Sakura",
    location: "Pune, Baner",
    city: "Pune",
    area: "Baner",
    slug: "sushi-sakura",
    platformUrl: "https://order.platform.com/sushi-sakura",
    customDomain: "",
    status: "active" as const,
    addedDate: "2026-02-14",
    owner: "Ananya Patel",
    email: "ananya@sushisakura.com",
    phone: "+91 65432 10987",
    tables: 10,
    todayOrders: 22,
  },
  {
    id: "5",
    name: "Dosa Delight",
    location: "Chennai, T. Nagar",
    city: "Chennai",
    area: "T. Nagar",
    slug: "dosa-delight",
    platformUrl: "https://order.platform.com/dosa-delight",
    customDomain: "",
    status: "inactive" as const,
    addedDate: "2026-02-20",
    owner: "Suresh Kumar",
    email: "suresh@dosadelight.com",
    phone: "+91 54321 09876",
    tables: 6,
    todayOrders: 0,
  },
];

export const mockMenuCategories = [
  { id: "starters", name: "Starters", icon: "🥗", count: 6 },
  { id: "main", name: "Main Course", icon: "🍛", count: 8 },
  { id: "drinks", name: "Drinks", icon: "🥤", count: 5 },
  { id: "desserts", name: "Desserts", icon: "🍰", count: 4 },
];

export const mockMenuItems = [
  {
    id: "1",
    categoryId: "starters",
    name: "Paneer Tikka",
    description: "Marinated cottage cheese grilled to perfection with spices",
    price: 280,
    image: "https://images.unsplash.com/photo-1748929479377-80a6a9b3e793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3VwJTIwc3RhcnRlciUyMGFwcGV0aXplcnxlbnwxfHx8fDE3NzI0OTA2Mjh8MA&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: true,
    isAvailable: true,
  },
  {
    id: "2",
    categoryId: "starters",
    name: "Chicken Lollipop",
    description: "Crispy fried chicken wings with tangy dipping sauce",
    price: 340,
    image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMHNhbGFkfGVufDF8fHx8MTc3MjQwNjMwMnww&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: false,
    isBestSeller: true,
    isAvailable: true,
  },
  {
    id: "3",
    categoryId: "starters",
    name: "Garlic Bread",
    description: "Toasted bread with herb butter and garlic",
    price: 150,
    image: "https://images.unsplash.com/photo-1655979284091-eea0e93405ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWFuJTIwYnJlYWQlMjBpbmRpYW4lMjBmb29kfGVufDF8fHx8MTc3MjQ5NTY3NHww&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: false,
    isAvailable: true,
  },
  {
    id: "4",
    categoryId: "main",
    name: "Butter Chicken",
    description: "Tender chicken in rich tomato-based creamy gravy",
    price: 420,
    image: "https://images.unsplash.com/photo-1712746784068-703c0c915611?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMGRpc2glMjBwbGF0ZXxlbnwxfHx8fDE3NzI0OTU2NTl8MA&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: false,
    isBestSeller: true,
    isAvailable: true,
  },
  {
    id: "5",
    categoryId: "main",
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce and fresh mozzarella",
    price: 380,
    image: "https://images.unsplash.com/photo-1597715469889-dd75fe4a1765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHNsaWNlJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NzI0OTU2NjN8MA&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: false,
    isAvailable: true,
  },
  {
    id: "6",
    categoryId: "main",
    name: "Spaghetti Carbonara",
    description: "Creamy pasta with pancetta, egg, and parmesan cheese",
    price: 450,
    image: "https://images.unsplash.com/photo-1609166639722-47053ca112ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGl0YWxpYW4lMjBjdWlzaW5lfGVufDF8fHx8MTc3MjQxNjg3OHww&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: false,
    isBestSeller: true,
    isAvailable: true,
  },
  {
    id: "7",
    categoryId: "main",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty with cheese, lettuce, tomato and pickles",
    price: 360,
    image: "https://images.unsplash.com/photo-1688912740203-2c595a6f7429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMGZhc3QlMjBmb29kfGVufDF8fHx8MTc3MjQ5NTY2Mnww&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: false,
    isBestSeller: true,
    isAvailable: false,
  },
  {
    id: "8",
    categoryId: "drinks",
    name: "Fresh Lime Soda",
    description: "Refreshing lime juice with soda and mint",
    price: 100,
    image: "https://images.unsplash.com/photo-1598915850240-6e6cae81457a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGp1aWNlJTIwZHJpbmtzJTIwYmV2ZXJhZ2VzfGVufDF8fHx8MTc3MjQ5NTY2M3ww&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: false,
    isAvailable: true,
  },
  {
    id: "9",
    categoryId: "drinks",
    name: "Mango Lassi",
    description: "Thick yogurt-based drink blended with sweet mango",
    price: 130,
    image: "https://images.unsplash.com/photo-1598915850240-6e6cae81457a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGp1aWNlJTIwZHJpbmtzJTIwYmV2ZXJhZ2VzfGVufDF8fHx8MTc3MjQ5NTY2M3ww&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: true,
    isAvailable: true,
  },
  {
    id: "10",
    categoryId: "desserts",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a gooey molten center",
    price: 220,
    image: "https://images.unsplash.com/photo-1736840334919-aac2d5af73e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NzI0NzA5Mjd8MA&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: true,
    isAvailable: true,
  },
  {
    id: "11",
    categoryId: "desserts",
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in rose-flavored sugar syrup",
    price: 150,
    image: "https://images.unsplash.com/photo-1736840334919-aac2d5af73e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NzI0NzA5Mjd8MA&ixlib=rb-4.1.0&q=80&w=400",
    isVeg: true,
    isBestSeller: false,
    isAvailable: true,
  },
];

export const mockTables = [
  { id: "t1", number: 1, seats: 4, status: "occupied" as const, activeOrder: "ORD-001" },
  { id: "t2", number: 2, seats: 2, status: "available" as const, activeOrder: null },
  { id: "t3", number: 3, seats: 6, status: "occupied" as const, activeOrder: "ORD-002" },
  { id: "t4", number: 4, seats: 4, status: "available" as const, activeOrder: null },
  { id: "t5", number: 5, seats: 8, status: "occupied" as const, activeOrder: "ORD-003" },
  { id: "t6", number: 6, seats: 4, status: "available" as const, activeOrder: null },
  { id: "t7", number: 7, seats: 2, status: "available" as const, activeOrder: null },
  { id: "t8", number: 8, seats: 6, status: "occupied" as const, activeOrder: "ORD-004" },
  { id: "t9", number: 9, seats: 4, status: "available" as const, activeOrder: null },
  { id: "t10", number: 10, seats: 4, status: "available" as const, activeOrder: null },
  { id: "t11", number: 11, seats: 2, status: "occupied" as const, activeOrder: "ORD-005" },
  { id: "t12", number: 12, seats: 6, status: "available" as const, activeOrder: null },
];

export const mockKitchenOrders = [
  {
    id: "ORD-001",
    tableNumber: 1,
    time: "12:35 PM",
    status: "new" as const,
    items: [
      { name: "Paneer Tikka", quantity: 2, notes: "Extra spicy" },
      { name: "Butter Chicken", quantity: 1, notes: "" },
      { name: "Garlic Naan", quantity: 3, notes: "" },
    ],
  },
  {
    id: "ORD-002",
    tableNumber: 3,
    time: "12:28 PM",
    status: "preparing" as const,
    items: [
      { name: "Margherita Pizza", quantity: 1, notes: "Extra cheese" },
      { name: "Chicken Lollipop", quantity: 2, notes: "Mild" },
      { name: "Fresh Lime Soda", quantity: 2, notes: "" },
    ],
  },
  {
    id: "ORD-003",
    tableNumber: 5,
    time: "12:15 PM",
    status: "preparing" as const,
    items: [
      { name: "Spaghetti Carbonara", quantity: 2, notes: "" },
      { name: "Garlic Bread", quantity: 1, notes: "" },
      { name: "Mango Lassi", quantity: 2, notes: "Less sweet" },
    ],
  },
  {
    id: "ORD-004",
    tableNumber: 8,
    time: "12:10 PM",
    status: "served" as const,
    items: [
      { name: "Classic Cheeseburger", quantity: 3, notes: "No pickles for one" },
      { name: "Fresh Lime Soda", quantity: 3, notes: "" },
    ],
  },
  {
    id: "ORD-005",
    tableNumber: 11,
    time: "12:05 PM",
    status: "new" as const,
    items: [
      { name: "Chocolate Lava Cake", quantity: 2, notes: "" },
      { name: "Gulab Jamun", quantity: 1, notes: "Warm please" },
    ],
  },
];

export const mockBillingOrders = {
  "t1": {
    tableNumber: 1,
    orders: [
      {
        id: "ORD-001", items: [
          { name: "Paneer Tikka", quantity: 2, price: 280 },
          { name: "Butter Chicken", quantity: 1, price: 420 },
          { name: "Garlic Bread", quantity: 3, price: 150 },
        ]
      },
    ],
  },
  "t3": {
    tableNumber: 3,
    orders: [
      {
        id: "ORD-002", items: [
          { name: "Margherita Pizza", quantity: 1, price: 380 },
          { name: "Chicken Lollipop", quantity: 2, price: 340 },
          { name: "Fresh Lime Soda", quantity: 2, price: 100 },
        ]
      },
    ],
  },
  "t5": {
    tableNumber: 5,
    orders: [
      {
        id: "ORD-003", items: [
          { name: "Spaghetti Carbonara", quantity: 2, price: 450 },
          { name: "Garlic Bread", quantity: 1, price: 150 },
          { name: "Mango Lassi", quantity: 2, price: 130 },
        ]
      },
    ],
  },
};

export const mockTableOrders = [
  {
    tableId: "t1", tableNumber: 1, seats: 4,
    orderId: "ORD-001", placedAt: "12:35 PM",
    guestCount: 3,
    billRequested: false,
    items: [
      { name: "Paneer Tikka", qty: 2, price: 280, notes: "Extra spicy", kitchenStatus: "served" as const },
      { name: "Butter Chicken", qty: 1, price: 420, notes: "", kitchenStatus: "preparing" as const },
      { name: "Garlic Naan", qty: 3, price: 80, notes: "", kitchenStatus: "new" as const },
      { name: "Mango Lassi", qty: 2, price: 130, notes: "", kitchenStatus: "served" as const },
    ],
  },
  {
    tableId: "t3", tableNumber: 3, seats: 6,
    orderId: "ORD-002", placedAt: "12:28 PM",
    guestCount: 5,
    billRequested: false,
    items: [
      { name: "Margherita Pizza", qty: 1, price: 380, notes: "Extra cheese", kitchenStatus: "served" as const },
      { name: "Chicken Lollipop", qty: 2, price: 340, notes: "Mild", kitchenStatus: "served" as const },
      { name: "Fresh Lime Soda", qty: 2, price: 100, notes: "", kitchenStatus: "served" as const },
      { name: "Chocolate Lava Cake", qty: 2, price: 220, notes: "", kitchenStatus: "preparing" as const },
    ],
  },
  {
    tableId: "t5", tableNumber: 5, seats: 8,
    orderId: "ORD-003", placedAt: "12:15 PM",
    guestCount: 6,
    billRequested: true,
    items: [
      { name: "Spaghetti Carbonara", qty: 2, price: 450, notes: "", kitchenStatus: "served" as const },
      { name: "Garlic Bread", qty: 1, price: 150, notes: "", kitchenStatus: "served" as const },
      { name: "Mango Lassi", qty: 2, price: 130, notes: "Less sweet", kitchenStatus: "served" as const },
    ],
  },
  {
    tableId: "t8", tableNumber: 8, seats: 6,
    orderId: "ORD-004", placedAt: "12:10 PM",
    guestCount: 4,
    billRequested: false,
    items: [
      { name: "Classic Cheeseburger", qty: 3, price: 360, notes: "No pickles for one", kitchenStatus: "served" as const },
      { name: "Fresh Lime Soda", qty: 3, price: 100, notes: "", kitchenStatus: "served" as const },
    ],
  },
  {
    tableId: "t11", tableNumber: 11, seats: 2,
    orderId: "ORD-005", placedAt: "12:05 PM",
    guestCount: 2,
    billRequested: false,
    items: [
      { name: "Chocolate Lava Cake", qty: 2, price: 220, notes: "", kitchenStatus: "new" as const },
      { name: "Gulab Jamun", qty: 1, price: 150, notes: "Warm please", kitchenStatus: "new" as const },
    ],
  },
];

export const mockStaffNotifications = [
  { id: "n1", type: "new_order" as const, tableNumber: 11, message: "New order placed at Table 11", time: "2 min ago", read: false },
  { id: "n2", type: "bill_request" as const, tableNumber: 5, message: "Table 5 requested the bill", time: "5 min ago", read: false },
  { id: "n3", type: "new_order" as const, tableNumber: 1, message: "New items added at Table 1", time: "12 min ago", read: true },
  { id: "n4", type: "served" as const, tableNumber: 8, message: "Table 8 order fully served", time: "20 min ago", read: true },
  { id: "n5", type: "new_order" as const, tableNumber: 3, message: "New order placed at Table 3", time: "25 min ago", read: true },
];

export const mockSalesTrend = [
  { day: "Mon", sales: 8400 },
  { day: "Tue", sales: 9200 },
  { day: "Wed", sales: 7800 },
  { day: "Thu", sales: 11200 },
  { day: "Fri", sales: 14500 },
  { day: "Sat", sales: 18200 },
  { day: "Sun", sales: 16800 },
];

export const mockTopItems = [
  { name: "Butter Chicken", orders: 86 },
  { name: "Paneer Tikka", orders: 72 },
  { name: "Spaghetti Carbonara", orders: 65 },
  { name: "Cheeseburger", orders: 58 },
  { name: "Margherita Pizza", orders: 49 },
];

export const mockCategoryRevenue = [
  { name: "Main Course", value: 45, color: "#f97316" },
  { name: "Starters", value: 25, color: "#fb923c" },
  { name: "Drinks", value: 15, color: "#fdba74" },
  { name: "Desserts", value: 15, color: "#fed7aa" },
];