import { Product } from "../types";

export const products: Product[] = [
  {
    id: "p-001",
    name: "Oversized Wool Blend Coat",
    description: "A timeless oversized coat crafted from a premium wool blend. Features a notch lapel, dropped shoulders, matching tie belt, and statement front pockets. Fully lined for warmth and structure.",
    price: 349.00,
    category: "Women",
    subCategory: "Coats",
    images: [
      "https://images.unsplash.com/photo-1550614000-4b95d4ebf0b0?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=1200",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Camel", "Ivory"],
    isNewArrival: true,
    isBestSeller: true,
  },
  {
    id: "p-002",
    name: "Satin Slip Dress",
    description: "Elegant midi-length slip dress in liquid satin. Cut on the bias for a flattering drape. Features a softly draped cowl neckline, extremely thin adjustable straps, and a side split.",
    price: 189.00,
    category: "Women",
    subCategory: "Dresses",
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1496345875659-11f878528389?auto=format&fit=crop&q=80&w=1200",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Emerald", "Champagne"],
    isBestSeller: true,
  },
  {
    id: "p-003",
    name: "Relaxed Linen Shirtdress",
    description: "Effortless button-down shirtdress spun from airy European linen. Featuring a classic point collar, chest pocket, and a curved hem. Relaxed, breezy fit styling.",
    price: 145.00,
    category: "Women",
    subCategory: "Dresses",
    images: [
      "https://images.unsplash.com/photo-1515347619152-4e5020bc8fef?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502716115624-b565e25a2e5d?auto=format&fit=crop&q=80&w=1200"
    ],
    sizes: ["S", "M", "L"],
    colors: ["White", "Oatmeal"],
  },
  {
    id: "p-004",
    name: "Tailored Single-Breasted Blazer",
    description: "A structural masterpiece. This single-breasted blazer offers strong shoulders, peak lapels, and a nipped-in waist. Woven from fine virgin wool with a slight stretch.",
    price: 295.00,
    category: "Women",
    subCategory: "Blazers",
    images: [
      "https://images.unsplash.com/photo-1560209617-059c0a6b5790?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1560209616-6ec415d487cb?auto=format&fit=crop&q=80&w=1200",
    ],
    sizes: ["34", "36", "38", "40", "42"],
    colors: ["Charcoal", "Black", "Navy"],
    isNewArrival: true,
  },
  {
    id: "p-005",
    name: "Ribbed Merino Wool Turtleneck",
    description: "An essential layering piece. Spun from ultra-fine Merino wool with an all-over rib stitch. Form-fitting contour, seamless roll neck.",
    price: 110.00,
    category: "Men",
    subCategory: "Knitwear",
    images: [
      "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&q=80&w=1200"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Ecru", "Navy"],
    isBestSeller: true,
  },
  {
    id: "p-006",
    name: "Structured Calf-Leather Tote",
    description: "Sleek and highly spacious. Crafted from full-grain Italian calf leather with an unlined interior exposing a natural suede finish. Hidden magnetic closure.",
    price: 495.00,
    category: "Accessories",
    subCategory: "Bags",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=1200",
    ],
    sizes: ["One Size"],
    colors: ["Cognac", "Black", "Olive"],
    isNewArrival: true,
  },
  {
    id: "p-007",
    name: "Washed Denim Trucker Jacket",
    description: "Classic trucker silhouette cast in heavily washed vintage-blue denim. Features branded silver-tone hardware, chest flap pockets, and adjustable waist tabs.",
    price: 155.00,
    category: "Men",
    subCategory: "Jackets",
    images: [
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Vintage Blue", "Charcoal"],
  },
  {
    id: "p-008",
    name: "Minimalist Leather Sneakers",
    description: "Clean lines and exceptional comfort. Handcrafted with premium smooth leather uppers, waxed cotton laces, and a durable Margom rubber sole.",
    price: 220.00,
    category: "Men",
    subCategory: "Shoes",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1200"
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["White", "Black"],
    isBestSeller: true,
  }
];

export const getProductsByCategory = (category: string) => {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase());
};

export const getProductById = (id: string) => {
  return products.find(p => p.id === id);
};
