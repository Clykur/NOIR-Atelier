export interface Product {
  id: string;
  name: string;
  price: number;
  category: "Outerwear" | "Bottoms" | "Tops" | "Accessories";
  sizes: string[];
  image: string;
  images: string[];
  description: string;
  tag?: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "The Obsidian Hoodie",
    price: 285,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    tag: "Bestseller",
    image: "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Heavyweight 500gsm French terry. Dropped shoulders, cropped body, extended sleeves. A silhouette that defines the modern uniform.",
  },
  {
    id: "p2",
    name: "Noir Cargo Trousers",
    price: 320,
    category: "Bottoms",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Articulated paneling. Japanese technical nylon. Nine asymmetric pockets. Designed for movement and structured collapse.",
  },
  {
    id: "p3",
    name: "The Silence Tee",
    price: 145,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "The perfect blank canvas. Mock neck, boxy fit, washed for an incredibly soft hand-feel. Absence of noise.",
  },
  {
    id: "p4",
    name: "Carbon Bomber Jacket",
    price: 495,
    category: "Outerwear",
    sizes: ["S", "M", "L", "XL"],
    tag: "Limited",
    image: "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Oversized flight jacket proportion. Matte finish, lightly padded. Two-way Riri zip closure.",
  },
  {
    id: "p5",
    name: "Void Wide-Leg Pants",
    price: 265,
    category: "Bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Flowing silhouette. High-waisted with a deep front pleat. Creates a pool of fabric over any footwear.",
  },
  {
    id: "p6",
    name: "Atelier Knit Sweater",
    price: 230,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Open-stitch mohair blend. Distressed edges for a lived-in feel. A piece that evolves with wear.",
  },
  {
    id: "p7",
    name: "Minimal Track Jacket",
    price: 310,
    category: "Outerwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Streamlined sportswear. Raglan sleeves, hidden pockets, mock collar. Uninterrupted lines.",
  },
  {
    id: "p8",
    name: "The Foundation Shirt",
    price: 175,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Crisp cotton poplin. Concealed placket. Slightly oversized to be worn alone or layered.",
  },
  {
    id: "p9",
    name: "The Sovereign Trench",
    price: 680,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    tag: "New",
    image: "https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Double-breasted trench in water-repellent wool-blend. Floor-length drama, structured shoulder. Presence without effort.",
  },
  {
    id: "p10",
    name: "Obsidian Tailored Short",
    price: 195,
    category: "Bottoms",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    tag: "New",
    image: "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Cut from Japanese selvedge twill. High-waist, mid-thigh. Sharp front crease, clean lines.",
  },
  {
    id: "p11",
    name: "The Merino Layer",
    price: 210,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.pexels.com/photos/3622622/pexels-photo-3622622.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/3622622/pexels-photo-3622622.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Superfine 17.5 micron merino. Feather-light, breathable across all climates. The invisible layer.",
  },
  {
    id: "p12",
    name: "Ghost Windbreaker",
    price: 375,
    category: "Outerwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tag: "Limited",
    image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Ultra-packable ripstop nylon. Heat-sealed seams. Folds into its own chest pocket. Disappears when not needed.",
  },
  {
    id: "p13",
    name: "Contour Ribbed Top",
    price: 160,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    tag: "New",
    image: "https://images.pexels.com/photos/5699518/pexels-photo-5699518.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/5699518/pexels-photo-5699518.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Second-skin ribbed jersey. Elongated crop, scoop back. Architectural without trying.",
  },
  {
    id: "p14",
    name: "Pleated Utility Trouser",
    price: 295,
    category: "Bottoms",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.pexels.com/photos/4210863/pexels-photo-4210863.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/4210863/pexels-photo-4210863.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description: "Triple-pleat construction. Tapered at the ankle. Matte gabardine that holds its shape indefinitely.",
  },
];
