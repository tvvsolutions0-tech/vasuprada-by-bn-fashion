import { Product, Testimonial, ShowcaseItem } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "vasu-001",
    name: "Jaipur Heritage Block Print Anarkali Set",
    tagline: "Authentic Handblock Craftsmanship",
    price: 3899,
    wholesalePrice: 1999,
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Ethnic Wear",
    description: "Flowing beautifully like royal poetry, this premium Anarkali set captures the authentic handblock printing of Sanganer, Jaipur. It features continuous floral creepers accented with real Gota Patti work done by hand by master karigars.",
    details: [
      "Set includes: Anarkali Kurta, Pants, and pure Chiffon Dupatta",
      "Premium 100% Breathable Jaipuri Cotton (60x60 thread count)",
      "Intricate handblock traditional butis using eco-friendly natural dyes",
      "Gota Patti lace detailing along neckline, cuffs, and hem of Anarkali",
      "Flared silhouette with elegant loop tie-ups at the waist",
      "Dry clean recommended / Hand wash cold separately"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    rating: 4.9,
    reviewsCount: 148,
    badge: "Royal Special"
  },
  {
    id: "vasu-002",
    name: "Royal Mughal Embroidered Chanderi Kurti",
    tagline: "A Touch of Heritage Sophistication",
    price: 2499,
    wholesalePrice: 1350,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Designer Kurtis",
    description: "Crafted in ethereal lightweight Chanderi Silk and lined with pure mulmul, this straight kurti exudes subtle grandeur. Inspired by regal court costumes, features light Zardozi embroidery with tiny seed pearls.",
    details: [
      "Classic straight fit with side slits",
      "Fabric: Premium Chanderi Silk with 100% cotton inner lining",
      "Delicate hand-embroidery work with mini pearls and gold threads",
      "Vibrant lavender floral hue perfect for daylight festivities or evening dinners",
      "Length: 44 inches with elegant mid-slit sleeves",
      "Dry clean only"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    rating: 4.8,
    reviewsCount: 92,
    badge: "Best Seller"
  },
  {
    id: "vasu-003",
    name: "Vibrant Peach Rose Lucknowi Chikankari Gown",
    tagline: "Floral Grace, Intricate Weaves",
    price: 4599,
    wholesalePrice: 2400,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Premium Dresses",
    description: "An elegant blend of Lucknow's traditional shadow work embroidery and Jaipur's floral styling. This heavy gown layout is styled with georgette fabric that creates custom luxury swirls with every move.",
    details: [
      "A-line full length designer gown",
      "Fabric: Premium Georgette layered with premium crepe lining",
      "All-over hand-done shadow work, Bakhiya, and Phanda stitches",
      "Embellished with micro mirror-work accents along front panel",
      "Comes with an adjustable satin belt with customized hand-made latkans",
      "Hand wash cold / Steam iron on reverse"
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewsCount: 204,
    badge: "Luxury Editorial"
  },
  {
    id: "vasu-004",
    name: "Jaipur Crimson Gota Chanderi Lehenga Set",
    tagline: "Festive Royalty Revamped",
    price: 7999,
    wholesalePrice: 4200,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Festive Collection",
    description: "A show-stopping classic lehenga choli set that honors Sanganer block artistry in a royal red palette. High quality fabric layered meticulously generates incredible volume and swing.",
    details: [
      "Set includes: Flared Lehenga, Designer Blouse, and Heavy organza dupatta",
      "Lehenga Fabric: Handblock Silk-cotton, Blouse: Dupion Silk with intricate hand-quilting",
      "Embroidery: Heavily loaded Gota Patti motifs and metallic gold dori stitches",
      "Fully elasticated back with customizable drawstring on the side with tassel loops",
      "Dupatta: Sheer heavy gold-bordered organza draping",
      "Dry clean only"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    rating: 5.0,
    reviewsCount: 61,
    badge: "Exclusive Bride"
  },
  {
    id: "vasu-005",
    name: "Golden Marigold Silk Kaftan Cord Set",
    tagline: "Contemporary Silhouette meets Traditional Craft",
    price: 3299,
    wholesalePrice: 1750,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Party Wear",
    description: "Relaxed fluid glamour designed for high-profile kitty parties, sangeet functions, and luxury lounge dinners. Its premium silk-satin flow is highlighted by gold embroidered details on the center-v-neckline.",
    details: [
      "Set includes: Kaftan tunic and matching straight pants with comfort stretch",
      "Fabric: Premium Satin-Silk blend which feels cooler than cotton but shines like silk",
      "Sanganeri floral patterns blended with abstract geometric borders",
      "Adjustable inner drawcord inside Kaftan to emphasize waist shape if preferred",
      "Porous weaved fabric perfect for all weather seasons",
      "Gentle cycle machine wash inside out"
    ],
    sizes: ["Free Size (S to XL)", "Plus Size (XXL to 4XL)"],
    rating: 4.7,
    reviewsCount: 88,
    badge: "Trending"
  },
  {
    id: "vasu-006",
    name: "Kashmiri Aari Work Palazzo Set",
    tagline: "Warm Royal Aesthetic of Sanganer",
    price: 3599,
    wholesalePrice: 1850,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Ethnic Wear",
    description: "Combining Kashmiri fine line aari thread-craft with local Jaipur dyeing, this comfortable yet ultra-luxurious palazzo set keeps you standing tall in both professional corporate events and warm family meets.",
    details: [
      "Set includes: V-neck short tunic and wide flared dynamic Palazzos",
      "Fabric: High grade viscose flax rayon blend offering drape and flow",
      "Neckline loaded with custom continuous crewel floral embroidery",
      "Side pockets built smartly into palms of pants for functionality",
      "Highly trusted base material from standard export grade supply chain",
      "Handwash with wool-safe detergent recommended"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    rating: 4.8,
    reviewsCount: 110,
    badge: "New Launch"
  },
  {
    id: "vasu-007",
    name: "Jaipur Handcrafted Potli Bag with Pearls",
    tagline: "The Perfect Accessory for Your Outfits",
    price: 999,
    wholesalePrice: 450,
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Accessories",
    description: "No dynamic ethnic dress is complete without our handwoven luxury potli match. Loaded with hanging pearls, handmade fabric pompoms and dense gold-thread tassels to secure your keys, phone and matching makeup essentials.",
    details: [
      "Fabric: Premium Raw Velvet base with Satin inner pouch hook",
      "Loaded with high-luster glass pearls and real brass beads",
      "Equipped with elegant braided drawstring ropes",
      "Provides premium traditional weight to complete any sangeet dress-up",
      "Handcrafted proudly by women self-help-groups in Sanganer"
    ],
    sizes: ["One Size"],
    rating: 4.9,
    reviewsCount: 180,
    badge: "Handcrafted Accessory"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Anjali Sharma",
    location: "Jaipur, Rajasthan",
    rating: 5,
    role: "Retail Buyer",
    text: "Mene Anarkali set buy kara tha, fabric ki quality bohot premium hai bilkul soft cotton. Jaipur block print aur gota patti work bilkul original hai. Shipping bohot fast thhi. Will definitely buy more!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
    socialHandle: "@anjali_fashionsta"
  },
  {
    id: "t2",
    name: "Pooja Deshmukh",
    location: "Mumbai, Maharashtra",
    rating: 5,
    role: "Reseller Partner",
    text: "I am working as a reseller with Vasuprada brand for last 1.5 years. Wholesale catalog is exceptionally high-converting. Customer feedback for Kurtis is 100% positive. Supporting my self-started business flawlessly!",
    avatar: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=150&auto=format&fit=crop",
    socialHandle: "@poojakurtis_mumbai"
  },
  {
    id: "t3",
    name: "Meera Nair",
    location: "London, United Kingdom",
    rating: 5,
    role: "Boutique Owner",
    text: "We ordered 200 items in our bulk batch for export to the UK. High-grade stitching quality and colors did not bleed during tests. Their wholesale prices are unmatched. Customers here are loving Sanganeri craftsmanship!",
    avatar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=150&auto=format&fit=crop",
    socialHandle: "@meera_ethnic_uk"
  }
];

export const SHOWCASE_GALLERY: ShowcaseItem[] = [
  {
    id: "s1",
    title: "Sanganeri Hand Block Printing Artistry",
    image: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=600&auto=format&fit=crop",
    category: "Block Printing",
    likes: 852
  },
  {
    id: "s2",
    title: "Premium Handcrafted Gota Patti details",
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=600&auto=format&fit=crop",
    category: "Embroidery Details",
    likes: 914
  },
  {
    id: "s3",
    title: "Our Jaipur Workshop Sanganer Outlet Entrance",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=600&auto=format&fit=crop",
    category: "Shop Outlet",
    likes: 1205
  },
  {
    id: "s4",
    title: "Ethereal Pastel Festive Drapes",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    category: "Festive Editorial",
    likes: 711
  }
];
