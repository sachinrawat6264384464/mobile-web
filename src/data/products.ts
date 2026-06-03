import { Product } from "@/context/AppContext";

export const BRANDS = [
  { name: "Apple", logoText: "" },
  { name: "Samsung", logoText: "SAMSUNG" },
  { name: "OnePlus", logoText: "1+" },
  { name: "Xiaomi", logoText: "xiaomi" },
  { name: "Realme", logoText: "realme" },
  { name: "Vivo", logoText: "vivo" },
  { name: "Oppo", logoText: "oppo" }
];

export const PRODUCTS: Product[] = [
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    price: 1199,
    originalPrice: 1299,
    discountBadge: "Save $100",
    rating: 4.9,
    reviewsCount: 342,
    image: "/images/iphone_16_pro.png",
    category: "Smartphones",
    brand: "Apple",
    colors: [
      { name: "Natural Titanium", hex: "#8a8b8c", image: "/images/iphone_16_pro_natural.png" },
      { name: "Desert Titanium", hex: "#c2b2a2", image: "/images/iphone_16_pro.png" },
      { name: "Black Titanium", hex: "#1f2022", image: "/images/iphone_16_pro_black.png" },
      { name: "White Titanium", hex: "#f2f1ed", image: "/images/iphone_16_pro_white.png" }
    ],
    specs: {
      screen: '6.3" Super Retina XDR OLED, 120Hz',
      processor: "A18 Pro chip with 6-core GPU",
      camera: "48MP Main + 48MP Ultra Wide + 12MP 5x Telephoto",
      battery: "Up to 23 hours video playback, 25W MagSafe",
      storage: "128GB / 256GB / 512GB / 1TB"
    },
    description: "The iPhone 16 Pro features a stunning Grade 5 Titanium design with a new Camera Control interface, the powerful A18 Pro chip, and unprecedented battery life. It stands at the absolute pinnacle of premium mobile engineering."
  },
  {
    id: "samsung-s25-ultra",
    name: "Samsung Galaxy S25 Ultra",
    price: 1299,
    originalPrice: 1399,
    discountBadge: "Deal of the Week",
    rating: 4.8,
    reviewsCount: 289,
    image: "/images/galaxy_s25_ultra.png",
    category: "Smartphones",
    brand: "Samsung",
    colors: [
      { name: "Titanium Gray", hex: "#8e8e93", image: "/images/galaxy_s25_ultra.png" },
      { name: "Titanium Black", hex: "#111111", image: "/images/galaxy_s25_ultra_black.png" },
      { name: "Titanium Silver", hex: "#d1d1d6", image: "/images/galaxy_s25_ultra_silver.png" },
      { name: "Titanium Yellow", hex: "#f2e3c6", image: "/images/galaxy_s25_ultra_yellow.png" }
    ],
    specs: {
      screen: '6.9" Dynamic AMOLED 2X, QHD+, 120Hz',
      processor: "Snapdragon 8 Gen 4 for Galaxy",
      camera: "200MP Main + 50MP Periscope + 50MP Wide + 12MP Ultra Wide",
      battery: "5000mAh, 45W Fast Charging, Wireless PowerShare",
      storage: "256GB / 512GB / 1TB"
    },
    description: "Experience the ultimate powerhouse with Galaxy AI. The Galaxy S25 Ultra redefines photography with its 200MP sensor, titanium frame, and built-in S Pen, running on the ultra-powerful Snapdragon 8 Gen 4 processor."
  },
  {
    id: "oneplus-13",
    name: "OnePlus 13",
    price: 799,
    originalPrice: 899,
    discountBadge: "Trending",
    rating: 4.7,
    reviewsCount: 156,
    image: "/images/oneplus_13.png",
    category: "Smartphones",
    brand: "OnePlus",
    colors: [
      { name: "Emerald Green", hex: "#0c3823", image: "/images/oneplus_13.png" },
      { name: "Obsidian Black", hex: "#1c1c1e", image: "/images/oneplus_13_black.png" },
      { name: "Glacier White", hex: "#f0f3f5", image: "/images/oneplus_13_white.png" }
    ],
    specs: {
      screen: '6.82" BOE X2 OLED, 2K, 120Hz',
      processor: "Snapdragon 8 Gen 4, up to 24GB RAM",
      camera: "50MP Main + 50MP Ultra Wide + 50MP Periscope 3x Hasselblad",
      battery: "6000mAh Silicon-Carbon, 100W SuperVOOC, 50W Wireless",
      storage: "256GB / 512GB"
    },
    description: "Co-developed with Hasselblad, the OnePlus 13 delivers incredible speed with a massive 6000mAh battery, 100W blazing fast charging, and an exquisite quad-curved premium display."
  },
  {
    id: "xiaomi-15-pro",
    name: "Xiaomi 15 Pro",
    price: 899,
    originalPrice: 999,
    discountBadge: "New Launch",
    rating: 4.7,
    reviewsCount: 112,
    image: "/images/xiaomi_15_pro.png",
    category: "Smartphones",
    brand: "Xiaomi",
    colors: [
      { name: "Ceramic Black", hex: "#0a0a0a", image: "/images/xiaomi_15_pro.png" },
      { name: "Mineral Silver", hex: "#e5e5e5", image: "/images/xiaomi_15_pro_silver.png" },
      { name: "Spruce Green", hex: "#2f4f4f", image: "/images/xiaomi_15_pro_green.png" }
    ],
    specs: {
      screen: '6.73" AMOLED micro-curved, 1.5K, 120Hz',
      processor: "Snapdragon 8 Gen 4, Leica Optics",
      camera: "50MP Leica Main + 50MP Leica Telephoto + 50MP Leica Ultra Wide",
      battery: "5400mAh, 90W HyperCharge, 50W Wireless",
      storage: "256GB / 512GB / 1TB"
    },
    description: "Xiaomi 15 Pro features next-generation Leica Summilux optical lenses for professional mobile photography, combined with a beautiful glass design and extremely bright 3000-nits micro-curved display."
  },
  {
    id: "watch-ultra",
    name: "Galaxy Watch Ultra",
    price: 649,
    originalPrice: 699,
    discountBadge: "10% OFF",
    rating: 4.6,
    reviewsCount: 88,
    image: "/images/galaxy_watch_ultra_gray.png",
    category: "Smart Watches",
    brand: "Samsung",
    colors: [
      { name: "Titanium Gray", hex: "#8e8e93", image: "/images/galaxy_watch_ultra_gray.png" },
      { name: "Titanium White", hex: "#fafafa", image: "/images/galaxy_watch_ultra_white.png" }
    ],
    specs: {
      screen: '1.5" Super AMOLED, Sapphire Crystal',
      processor: "Exynos W1000 3nm chip",
      camera: "No camera (Health & GPS tracking)",
      battery: "Up to 100 hours in Power Saving mode",
      storage: "32GB Storage, LTE Ready"
    },
    description: "Built for endurance and adventure. The Galaxy Watch Ultra features a titanium cushion case, dual-frequency GPS, advanced health metrics with BioActive Sensor, and up to 100m water resistance."
  },
  {
    id: "apple-watch-s10",
    name: "Apple Watch Series 10",
    price: 399,
    rating: 4.8,
    reviewsCount: 195,
    image: "/images/apple_watch_s10_black.png",
    category: "Smart Watches",
    brand: "Apple",
    colors: [
      { name: "Jet Black", hex: "#050505", image: "/images/apple_watch_s10_black.png" },
      { name: "Rose Gold", hex: "#fad6d6", image: "/images/apple_watch_s10_gold.png" },
      { name: "Silver Aluminum", hex: "#e1e1e6", image: "/images/apple_watch_s10_silver.png" }
    ],
    specs: {
      screen: "Always-On Retina OLED, Wide-Angle",
      processor: "S10 SiP with 4-core Neural Engine",
      camera: "Health, ECG & Sleep Apnea detection",
      battery: "Up to 18 hours (fast charging to 80% in 30m)",
      storage: "64GB Storage"
    },
    description: "The thinnest Apple Watch ever, featuring the largest display area, sleep apnea notification, fast charging, water temperature sensor, and advanced training metrics."
  },
  {
    id: "airpods-pro-2",
    name: "AirPods Pro (2nd Gen)",
    price: 199,
    originalPrice: 249,
    discountBadge: "Save $50",
    rating: 4.9,
    reviewsCount: 512,
    image: "/images/airpods_pro_2.png",
    category: "Earbuds",
    brand: "Apple",
    colors: [
      { name: "White", hex: "#ffffff", image: "/images/airpods_pro_2.png" }
    ],
    specs: {
      screen: "Active Noise Cancellation / Transparency",
      processor: "Apple H2 Headphone Chip",
      camera: "Personalized Spatial Audio with dynamic tracking",
      battery: "Up to 6 hours listening time, 30 hours with case",
      storage: "USB-C MagSafe Charging Case with speaker"
    },
    description: "Re-engineered with up to 2x more Active Noise Cancellation, Adaptive Audio that dynamically tailors noise control to your environment, and touch control on the stem."
  },
  {
    id: "buds-3-pro",
    name: "OnePlus Buds 3 Pro",
    price: 149,
    rating: 4.6,
    reviewsCount: 74,
    image: "/images/buds_3_pro_blue.png",
    category: "Earbuds",
    brand: "OnePlus",
    colors: [
      { name: "Splendid Blue", hex: "#3b5998", image: "/images/buds_3_pro_blue.png" },
      { name: "Obsidian Black", hex: "#1c1c1e", image: "/images/buds_3_pro_black.png" }
    ],
    specs: {
      screen: "49dB Smart Adaptive Noise Cancellation",
      processor: "Dual Drivers (11mm + 6mm) with Dynaudio",
      camera: "High-Res LHDC 5.0 Audio",
      battery: "Up to 44 hours of total playback, fast charge",
      storage: "IP55 Water and Sweat Resistance"
    },
    description: "Experience audiophile-grade wireless sound with OnePlus Buds 3 Pro. Powered by dual dynamic drivers and tuned by Dynaudio, they deliver stunning spatial acoustics and crystal clear high notes."
  },
  {
    id: "charger-100w",
    name: "100W GaN Fast Charger",
    price: 49,
    originalPrice: 59,
    discountBadge: "Hot",
    rating: 4.5,
    reviewsCount: 93,
    image: "/images/charger_100w_black.png",
    category: "Chargers",
    brand: "Xiaomi",
    colors: [
      { name: "Matte Black", hex: "#222222", image: "/images/charger_100w_black.png" },
      { name: "Glossy White", hex: "#ffffff", image: "/images/charger_100w_white.png" }
    ],
    specs: {
      screen: "3x USB-C ports, 1x USB-A port",
      processor: "Gallium Nitride (GaN) Tech",
      camera: "Over-current and temperature protection",
      battery: "Simultaneous charging of 4 devices",
      storage: "Universal compatibility (MacBook/iPhone/Galaxy)"
    },
    description: "Compact and powerful multi-port GaN charger. Supports Power Delivery 3.0 and Quick Charge 4.0, enabling you to charge your laptop, phone, and tablet all at once at lightning speeds."
  },
  {
    id: "powerbank-20k",
    name: "20,000mAh Power Bank",
    price: 39,
    rating: 4.6,
    reviewsCount: 104,
    image: "/images/powerbank_20k_gray.png",
    category: "Power Banks",
    brand: "Realme",
    colors: [
      { name: "Carbon Gray", hex: "#444444", image: "/images/powerbank_20k_gray.png" },
      { name: "Active Yellow", hex: "#ffd700", image: "/images/powerbank_20k_yellow.png" }
    ],
    specs: {
      screen: "LED Digital Power Indicator Display",
      processor: "22.5W Two-Way Fast Charge",
      camera: "High-density Lithium Polymer battery",
      battery: "Charge iPhone 15 up to 4.5 times",
      storage: "2x USB-A Output, 1x Type-C Input/Output"
    },
    description: "A sleek, lightweight 20,000mAh external battery pack that supports 22.5W two-way fast charging. Keep all your devices fueled on the go with absolute reliability."
  }
];

export const CATEGORIES = [
  { name: "Smartphones", count: 4, icon: "Smartphone" },
  { name: "Smart Watches", count: 2, icon: "Watch" },
  { name: "Earbuds", count: 2, icon: "Headphones" },
  { name: "Chargers", count: 1, icon: "Zap" },
  { name: "Power Banks", count: 1, icon: "BatteryCharging" },
  { name: "Accessories", count: 0, icon: "Usb" }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Tech Enthusiast",
    rating: 5,
    text: "MobileHub provided the best shopping experience! My iPhone 16 Pro was delivered in under 2 hours, brand new, sealed, with complete warranty card. Highly recommended!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    name: "David Chen",
    role: "Software Developer",
    rating: 5,
    text: "Unbeatable pricing for the Galaxy S25 Ultra! The EMI process was incredibly smooth and took only 3 minutes to approve. Their customer support chat was also very responsive.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    name: "Amara Okoye",
    role: "Creative Director",
    rating: 4,
    text: "Love their collection of high-end accessories. Got the 100W GaN charger and OnePlus Buds 3 Pro. Shipping was overnight and packing was premium.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
  }
];

export const ADVANTAGES = [
  {
    title: "Fast Delivery",
    desc: "Same day shipping in metro cities or express 2-day delivery nationwide.",
    icon: "Truck"
  },
  {
    title: "Genuine Products",
    desc: "100% original electronic products backed by brand authorizations.",
    icon: "ShieldCheck"
  },
  {
    title: "EMI Available",
    desc: "Easy monthly installments with 0% interest on major credit cards.",
    icon: "CreditCard"
  },
  {
    title: "Warranty Support",
    desc: "Hassle-free 1-year official brand warranty and easy service claims.",
    icon: "Activity"
  },
  {
    title: "Easy Returns",
    desc: "No questions asked 7-day money back returns policy.",
    icon: "RefreshCw"
  },
  {
    title: "24/7 Support",
    desc: "Dedicated tech experts ready to answer your questions at any hour.",
    icon: "MessageSquare"
  }
];

export const FAQS = [
  {
    question: "Are all products sold on MobileHub completely genuine?",
    answer: "Absolutely. Every smartphone, smartwatch, and accessory sold on MobileHub is sourced directly from original manufacturers (Apple, Samsung, OnePlus, Xiaomi, etc.) with official seals, matching IMEI numbers, and official manufacturer warranty coverage."
  },
  {
    question: "How does the same-day express delivery work?",
    answer: "In major metropolitan areas, orders placed before 2:00 PM are processed immediately and dispatched via our dedicated courier fleet. Most deliveries arrive at your doorstep in under 3 hours. For other locations, express 2-day shipping is standard."
  },
  {
    question: "Do you offer zero-interest financing or EMI options?",
    answer: "Yes, we support flexible No-Cost EMI plans spanning 3, 6, 9, or 12 months in partnership with all major credit cards. Standard debit card EMI and buy-now-pay-later (BNPL) structures are also supported during checkout."
  },
  {
    question: "What is your return policy if I change my mind?",
    answer: "We offer a 7-day hassle-free return window for all unopened products. Simply generate a return ticket from your profile or contact support. Once the seal inspection is complete, a full refund will be credited back to your original payment method in 24 hours."
  },
  {
    question: "Can I trade in my old device for credit?",
    answer: "Yes! Use our instant trade-in tool to select your old model and grade its condition. We will deduct its value directly from your new flagship purchase. Our delivery agent will collect your old device and hand over your new phone on the spot."
  }
];
