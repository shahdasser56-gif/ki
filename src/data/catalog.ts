export type ProductTag = "best" | "new" | "sale";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  blurb: string;
  colors: { name: string; hex: string }[];
  tags: ProductTag[];
  rooms: string[];
  stock: number;
  specs: string[];
};

export type Room = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  tint: string;
  ink: string;
};

export const ROOMS: Room[] = [
  {
    slug: "living-room",
    index: "01",
    name: "Living Room",
    tagline: "Cinema, sound and calm",
    description:
      "Where the whole house gathers. Big-picture entertainment, room-filling sound and quiet automation that keeps the evening effortless.",
    image: "/images/room-living.png",
    tint: "#E1F3FF",
    ink: "#2C3BD6",
  },
  {
    slug: "home-office",
    index: "02",
    name: "Home Office",
    tagline: "Focus from nine to five",
    description:
      "A workstation that carries a full working day: crisp displays, all-day battery, tactile input and audio that keeps the calls clear.",
    image: "/images/room-office.png",
    tint: "#E8E5FF",
    ink: "#485BFF",
  },
  {
    slug: "gaming-room",
    index: "03",
    name: "Gaming Room",
    tagline: "Frames, light and immersion",
    description:
      "High refresh rates, mechanical precision and lighting that reacts to the game. Built for the sessions that run past midnight.",
    image: "/images/room-gaming.png",
    tint: "#EDE4FF",
    ink: "#6C3BD6",
  },
  {
    slug: "kitchen",
    index: "04",
    name: "Kitchen",
    tagline: "From the first coffee",
    description:
      "Small appliances that do one thing exceptionally well, plus the sensors and speakers that keep the busiest room in the house running.",
    image: "/images/room-kitchen.png",
    tint: "#BDEEDC",
    ink: "#1B7A5A",
  },
  {
    slug: "bedroom",
    index: "05",
    name: "Bedroom",
    tagline: "Light that ends the day",
    description:
      "Warm dimmable lighting, clean air and audio soft enough for the last hour of the evening. Technology that knows when to disappear.",
    image: "/images/room-bedroom.png",
    tint: "#F1E7FF",
    ink: "#7A4FD6",
  },
  {
    slug: "outdoor",
    index: "06",
    name: "Outdoor",
    tagline: "Terrace, garden, front door",
    description:
      "Weatherproof security, portable sound and power that follows you outside. The house does not stop at the front door.",
    image: "/images/room-outdoor.png",
    tint: "#DFF6EA",
    ink: "#1B7A5A",
  },
];

const img = {
  headphones:
    "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  laptop:
    "https://images.pexels.com/photos/943596/pexels-photo-943596.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  monitor:
    "https://images.pexels.com/photos/7057/desk-office-computer-imac.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  mouse:
    "https://images.pexels.com/photos/6932748/pexels-photo-6932748.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  speaker:
    "https://images.pexels.com/photos/12021852/pexels-photo-12021852.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  console:
    "https://images.pexels.com/photos/4523006/pexels-photo-4523006.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  coffee:
    "https://images.pexels.com/photos/20007217/pexels-photo-20007217.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  camera:
    "https://images.pexels.com/photos/24346971/pexels-photo-24346971.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  tv: "https://images.pexels.com/photos/14715808/pexels-photo-14715808.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  keyboard:
    "https://images.pexels.com/photos/3812048/pexels-photo-3812048.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  lamp: "https://images.pexels.com/photos/40493746/pexels-photo-40493746.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  purifier:
    "https://images.pexels.com/photos/31726758/pexels-photo-31726758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  gamingPc:
    "https://images.pexels.com/photos/7858742/pexels-photo-7858742.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  smartSpeaker:
    "https://images.pexels.com/photos/36326800/pexels-photo-36326800.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

export const PRODUCTS: Product[] = [
  {
    id: "p-headphones",
    name: "Sony WH-1000XM5 Wireless Headphones",
    brand: "Sony",
    category: "Audio",
    price: 149,
    oldPrice: 189,
    rating: 4.8,
    reviews: 1284,
    image: img.headphones,
    blurb:
      "Industry-leading noise cancellation with eight microphones and a 30-hour battery that survives a full week of commutes.",
    colors: [
      { name: "Midnight Navy", hex: "#141B34" },
      { name: "Platinum Silver", hex: "#D8DCE6" },
      { name: "Sand Blue", hex: "#9FB2CE" },
    ],
    tags: ["best", "sale"],
    rooms: ["living-room", "home-office", "bedroom"],
    stock: 24,
    specs: ["30h battery", "ANC v2", "LDAC hi-res"],
  },
  {
    id: "p-macbook",
    name: 'Apple MacBook Air 13" M3',
    brand: "Apple",
    category: "Laptops",
    price: 799,
    rating: 4.9,
    reviews: 942,
    image: img.laptop,
    blurb:
      "Silent, fanless and fast enough for a full studio workflow — with a battery that outlasts the working day.",
    colors: [
      { name: "Midnight", hex: "#1E2432" },
      { name: "Starlight", hex: "#EFE6D9" },
      { name: "Sky Blue", hex: "#B6C7E4" },
    ],
    tags: ["new", "best"],
    rooms: ["home-office"],
    stock: 11,
    specs: ["M3 chip", "18h battery", "13.6” Liquid Retina"],
  },
  {
    id: "p-monitor",
    name: 'Samsung Smart Monitor M8 32"',
    brand: "Samsung",
    category: "Monitors",
    price: 229,
    oldPrice: 269,
    rating: 4.6,
    reviews: 611,
    image: img.monitor,
    blurb:
      "A 4K display that doubles as a smart TV, with a slim aluminium body and a webcam that disappears when the call ends.",
    colors: [
      { name: "Warm White", hex: "#F2F3F7" },
      { name: "Sunset Pink", hex: "#E8C9CB" },
      { name: "Cloud Blue", hex: "#A9C4E5" },
    ],
    tags: ["sale"],
    rooms: ["home-office", "gaming-room"],
    stock: 18,
    specs: ["4K UHD", "Smart TV apps", "USB-C 65W"],
  },
  {
    id: "p-mouse",
    name: "Logitech MX Master 3S Wireless Mouse",
    brand: "Logitech",
    category: "Accessories",
    price: 39,
    rating: 4.7,
    reviews: 2103,
    image: img.mouse,
    blurb:
      "Quiet clicks, an 8K DPI sensor that tracks on glass and a magnetic scroll wheel that moves a thousand lines a second.",
    colors: [
      { name: "Graphite", hex: "#3A3F4C" },
      { name: "Pale Grey", hex: "#D9DCE3" },
      { name: "Midnight Rose", hex: "#8C6470" },
    ],
    tags: ["best"],
    rooms: ["home-office", "gaming-room"],
    stock: 62,
    specs: ["8K DPI", "70-day battery", "Multi-device"],
  },
  {
    id: "p-speaker",
    name: "JBL Flip 6 Portable Speaker",
    brand: "JBL",
    category: "Audio",
    price: 79,
    rating: 4.5,
    reviews: 876,
    image: img.speaker,
    blurb:
      "IP67 waterproof, twelve hours of playtime and a racetrack driver that punches far above its size.",
    colors: [
      { name: "Coral Red", hex: "#FF795B" },
      { name: "Ocean Blue", hex: "#2F5BA8" },
      { name: "Squad Black", hex: "#20242E" },
    ],
    tags: ["best"],
    rooms: ["outdoor", "living-room", "kitchen"],
    stock: 40,
    specs: ["IP67", "12h playtime", "PartyBoost"],
  },
  {
    id: "p-switch",
    name: "Nintendo Switch OLED Console",
    brand: "Nintendo",
    category: "Gaming",
    price: 249,
    rating: 4.8,
    reviews: 1540,
    image: img.console,
    blurb:
      "A vivid 7-inch OLED panel, a wide adjustable stand and 64GB of storage for the games that travel with you.",
    colors: [
      { name: "White", hex: "#F4F5F8" },
      { name: "Neon", hex: "#FF795B" },
      { name: "Neon Blue", hex: "#485BFF" },
    ],
    tags: ["new"],
    rooms: ["gaming-room", "living-room"],
    stock: 15,
    specs: ["7” OLED", "64GB", "Dock included"],
  },
  {
    id: "p-coffee",
    name: "De'Longhi Smart Coffee Machine",
    brand: "De'Longhi",
    category: "Kitchen",
    price: 119,
    oldPrice: 149,
    rating: 4.4,
    reviews: 428,
    image: img.coffee,
    blurb:
      "Bean-to-cup in under a minute, with app scheduling so the first espresso is ready before you reach the kitchen.",
    colors: [
      { name: "Matte Black", hex: "#23262E" },
      { name: "Soft Mint", hex: "#BDEEDC" },
      { name: "Cream", hex: "#EFE7DA" },
    ],
    tags: ["sale"],
    rooms: ["kitchen"],
    stock: 21,
    specs: ["15 bar", "App scheduling", "1.2L tank"],
  },
  {
    id: "p-camera",
    name: "Arlo Smart Home Camera 2K",
    brand: "Arlo",
    category: "Security",
    price: 59,
    rating: 4.6,
    reviews: 733,
    image: img.camera,
    blurb:
      "Wire-free 2K video, colour night vision and person detection that tells a delivery from a passing car.",
    colors: [
      { name: "White", hex: "#F4F5F8" },
      { name: "Charcoal", hex: "#2C313B" },
    ],
    tags: ["best"],
    rooms: ["outdoor", "living-room", "bedroom"],
    stock: 33,
    specs: ["2K HDR", "Night vision", "6-month battery"],
  },
  {
    id: "p-tv",
    name: 'LG OLED evo 65" 4K Smart TV',
    brand: "LG",
    category: "TVs",
    price: 899,
    rating: 4.9,
    reviews: 512,
    image: img.tv,
    blurb:
      "Self-lit pixels, perfect black and a gallery-thin panel that sits flush against the wall like a framed print.",
    colors: [
      { name: "Gallery Silver", hex: "#C9CDD6" },
      { name: "Black", hex: "#16191F" },
    ],
    tags: ["new", "best"],
    rooms: ["living-room", "bedroom"],
    stock: 8,
    specs: ["OLED evo", "120Hz", "Dolby Atmos"],
  },
  {
    id: "p-lights",
    name: "Nanoleaf Shapes Lighting Kit",
    brand: "Nanoleaf",
    category: "Lighting",
    price: 89,
    rating: 4.5,
    reviews: 690,
    image: img.lamp,
    blurb:
      "Modular hexagon panels that react to music and screen colour, and screw to the wall without tools.",
    colors: [
      { name: "Aurora Violet", hex: "#8B6BE8" },
      { name: "Ice White", hex: "#EAF2FF" },
      { name: "Coral", hex: "#FF795B" },
    ],
    tags: ["best"],
    rooms: ["gaming-room", "bedroom"],
    stock: 27,
    specs: ["9 panels", "Music sync", "Matter ready"],
  },
  {
    id: "p-keyboard",
    name: "Keychron K8 Pro Mechanical Keyboard",
    brand: "Keychron",
    category: "Accessories",
    price: 109,
    oldPrice: 129,
    rating: 4.7,
    reviews: 405,
    image: img.keyboard,
    blurb:
      "Hot-swappable switches, QMK/VIA remapping and a gasket mount that makes a long typing day feel softer.",
    colors: [
      { name: "Carbon Black", hex: "#22262E" },
      { name: "Arctic White", hex: "#EDEFF4" },
    ],
    tags: ["sale"],
    rooms: ["home-office", "gaming-room"],
    stock: 19,
    specs: ["Hot-swap", "RGB", "Bluetooth 5.1"],
  },
  {
    id: "p-purifier",
    name: "Dyson Purifier Hot+Cool",
    brand: "Dyson",
    category: "Climate",
    price: 329,
    rating: 4.6,
    reviews: 288,
    image: img.purifier,
    blurb:
      "HEPA filtration, heating and a bladeless fan in one quiet tower that reads the room and adjusts itself.",
    colors: [
      { name: "Nickel / White", hex: "#D9DCE3" },
      { name: "Black / Nickel", hex: "#2A2E36" },
    ],
    tags: [],
    rooms: ["bedroom", "living-room"],
    stock: 9,
    specs: ["HEPA H13", "Heating + cooling", "Air quality sensor"],
  },
  {
    id: "p-gamingpc",
    name: "Aurora RGB Gaming Desktop",
    brand: "Aurora",
    category: "Gaming",
    price: 1299,
    rating: 4.8,
    reviews: 176,
    image: img.gamingPc,
    blurb:
      "A tempered-glass tower with liquid cooling and a next-generation GPU, tuned for 1440p at triple-digit frames.",
    colors: [
      { name: "White Edition", hex: "#F0F2F6" },
      { name: "Black Edition", hex: "#1B1E25" },
    ],
    tags: ["new"],
    rooms: ["gaming-room"],
    stock: 5,
    specs: ["RTX graphics", "32GB DDR5", "2TB NVMe"],
  },
  {
    id: "p-smart-speaker",
    name: "Sonos Era 100 Smart Speaker",
    brand: "Sonos",
    category: "Audio",
    price: 119,
    rating: 4.6,
    reviews: 549,
    image: img.smartSpeaker,
    blurb:
      "Stereo sound from a single compact body, with voice control that can be hard-muted at the touch of a switch.",
    colors: [
      { name: "Matte Black", hex: "#23262E" },
      { name: "Matte White", hex: "#F1F2F6" },
    ],
    tags: [],
    rooms: ["kitchen", "bedroom", "home-office"],
    stock: 31,
    specs: ["Stereo pair", "Wi-Fi 6", "Line-in"],
  },
  {
    id: "p-outdoor-cam",
    name: "Arlo Outdoor Camera Duo",
    brand: "Arlo",
    category: "Security",
    price: 149,
    oldPrice: 179,
    rating: 4.7,
    reviews: 322,
    image: img.camera,
    blurb:
      "Two weatherproof cameras with a shared solar-ready hub, covering the terrace and the front door at once.",
    colors: [
      { name: "Weathered White", hex: "#EDEFF4" },
      { name: "Charcoal", hex: "#2C313B" },
    ],
    tags: ["sale"],
    rooms: ["outdoor"],
    stock: 12,
    specs: ["2 cameras", "IP65", "Solar ready"],
  },
  {
    id: "p-party",
    name: "JBL PartyBox Encore Speaker",
    brand: "JBL",
    category: "Audio",
    price: 199,
    rating: 4.5,
    reviews: 214,
    image: img.speaker,
    blurb:
      "A hundred watts of portable sound with a synchronised light ring and a wireless mic for the terrace.",
    colors: [
      { name: "Black", hex: "#20242E" },
      { name: "Coral", hex: "#FF795B" },
    ],
    tags: [],
    rooms: ["outdoor", "gaming-room"],
    stock: 14,
    specs: ["100W", "Light show", "Wireless mic"],
  },
];

export const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category))).sort();
export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const roomBySlug = (slug: string) => ROOMS.find((r) => r.slug === slug);
export const productsInRoom = (slug: string) => PRODUCTS.filter((p) => p.rooms.includes(slug));
export const countInRoom = (slug: string) => productsInRoom(slug).length;

export const fmtJD = (value: number) =>
  `${value.toLocaleString("en-US", { minimumFractionDigits: value % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })} JD`;
