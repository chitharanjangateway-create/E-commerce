const productPhoto = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=900&q=85`;

export const products = [
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    category: "T-Shirts",
    price: 28,
    originalPrice: 35,
    rating: 4.8,
    reviewCount: 256,
    stock: 50,
    image: productPhoto("photo-1521572163474-6864f9cf17ab"),
    colorImages: {
      White: productPhoto("photo-1521572163474-6864f9cf17ab"),
      Black: productPhoto("photo-1562157873-818bc0726f68"),
      Navy: productPhoto("photo-1583744946564-b52d01e7f922"),
      Gray: productPhoto("photo-1562157873-818bc0726f68")
    },
    colorSwatches: {
      White: "#f5f5f3",
      Black: "#1f1f1f",
      Navy: "#24364d",
      Gray: "#9ca3af"
    },
    colorPriceAdjustments: {
      White: 0,
      Black: 0,
      Navy: 2,
      Gray: 1
    },
    sizePriceAdjustments: {
      XS: 0,
      S: 0,
      M: 0,
      L: 0,
      XL: 2,
      XXL: 4
    },
    description: "A timeless crewneck t-shirt crafted from soft cotton jersey. Perfect for everyday wear with a relaxed fit.",
    specifications: {
      material: "100% cotton",
      fit: "Regular fit",
      care: "Machine wash cold",
      style: "Crew neck"
    },
    colors: ["White", "Black", "Navy", "Gray"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "BEST SELLER",
    reviews: [
      { author: "Alex M.", rating: 5, text: "Perfect weight and fit. Bought in multiple colors.", date: "2 weeks ago" },
      { author: "Jordan P.", rating: 5, text: "Great quality cotton. Washes well without shrinking.", date: "3 weeks ago" }
    ]
  },
  {
    id: 2,
    name: "Slim Fit Polo Shirt",
    category: "Shirts",
    price: 45,
    originalPrice: 58,
    rating: 4.7,
    reviewCount: 178,
    stock: 35,
    image: productPhoto("photo-1586790170083-2f9ceadc732d"),
    colorImages: {
      White: productPhoto("photo-1586790170083-2f9ceadc732d"),
      Black: productPhoto("photo-1620012253295-c15cc3e65df4"),
      Burgundy: productPhoto("photo-1611312449408-fcece27cdbb7"),
      ForestGreen: productPhoto("photo-1620012253295-c15cc3e65df4")
    },
    colorSwatches: {
      White: "#f5f5f3",
      Black: "#1f1f1f",
      Burgundy: "#722f37",
      ForestGreen: "#228b22"
    },
    colorPriceAdjustments: {
      White: 0,
      Black: 0,
      Burgundy: 3,
      ForestGreen: 3
    },
    sizePriceAdjustments: {
      S: 0,
      M: 0,
      L: 0,
      XL: 2,
      XXL: 4
    },
    description: "A sophisticated polo shirt with a tailored silhouette. Features a ribbed collar and premium pique fabric.",
    specifications: {
      material: "Cotton pique",
      fit: "Slim fit",
      care: "Machine wash gentle",
      style: "Polo collar, short sleeve"
    },
    colors: ["White", "Black", "Burgundy", "ForestGreen"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "NEW",
    reviews: [
      { author: "Ryan K.", rating: 5, text: "Perfect fit and the fabric holds up well after many washes.", date: "1 week ago" },
      { author: "Chris T.", rating: 4, text: "Great material, runs slightly slim.", date: "2 weeks ago" }
    ]
  },
  {
    id: 3,
    name: "Oxford Button-Down Shirt",
    category: "Shirts",
    price: 55,
    originalPrice: 72,
    rating: 4.6,
    reviewCount: 142,
    stock: 28,
    image: productPhoto("photo-1598033129183-c4f50c736f10"),
    colorImages: {
      White: productPhoto("photo-1598033129183-c4f50c736f10"),
      LightBlue: productPhoto("photo-1603252109303-2751441dd157"),
      Pink: productPhoto("photo-1596755094514-f87e34085b2c"),
      Striped: productPhoto("photo-1603252109360-909baaf261c7")
    },
    colorSwatches: {
      White: "#f5f5f3",
      LightBlue: "#87ceeb",
      Pink: "#f4c2c2",
      Striped: "#6b8c7a"
    },
    colorPriceAdjustments: {
      White: 0,
      LightBlue: 0,
      Pink: 2,
      Striped: 3
    },
    sizePriceAdjustments: {
      S: 0,
      M: 0,
      L: 2,
      XL: 4,
      XXL: 6
    },
    description: "A classic Oxford shirt in soft cotton with a relaxed collar and barrel cuffs. Versatile for both casual and formal settings.",
    specifications: {
      material: "Cotton Oxford cloth",
      fit: "Regular fit",
      care: "Machine wash cold",
      style: "Button-down collar, chest pocket"
    },
    colors: ["White", "LightBlue", "Pink", "Striped"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: null,
    reviews: [
      { author: "David L.", rating: 5, text: "Great quality Oxford cloth. Perfect under a blazer.", date: "4 days ago" },
      { author: "Michael B.", rating: 4, text: "Good fit and the fabric has a nice weight to it.", date: "2 weeks ago" }
    ]
  },
  {
    id: 4,
    name: "Graphic Crewneck T-Shirt",
    category: "T-Shirts",
    price: 32,
    originalPrice: 40,
    rating: 4.5,
    reviewCount: 89,
    stock: 42,
    image: productPhoto("photo-1503341504253-dff4815485f1"),
    colorImages: {
      White: productPhoto("photo-1503341504253-dff4815485f1"),
      HeatherGray: productPhoto("photo-1562157873-818bc0726f68"),
      Black: productPhoto("photo-1503341504253-dff4815485f1"),
      VintageBlack: productPhoto("photo-1562157873-818bc0726f68")
    },
    colorSwatches: {
      White: "#f5f5f3",
      HeatherGray: "#999999",
      Black: "#1f1f1f",
      VintageBlack: "#2d2d2d"
    },
    colorPriceAdjustments: {
      White: 0,
      HeatherGray: 0,
      Black: 0,
      VintageBlack: 1
    },
    sizePriceAdjustments: {
      XS: 0,
      S: 0,
      M: 0,
      L: 0,
      XL: 2
    },
    description: "A comfortable cotton crewneck featuring a unique graphic design. Pre-shrunk and soft-washed for a lived-in feel.",
    specifications: {
      material: "Cotton jersey blend",
      fit: "Regular fit",
      care: "Machine wash cold",
      style: "Crew neck, short sleeve"
    },
    colors: ["White", "HeatherGray", "Black", "VintageBlack"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: null,
    reviews: [
      { author: "Sam R.", rating: 5, text: "The graphic is high quality and hasn't cracked after washes.", date: "5 days ago" },
      { author: "Taylor W.", rating: 4, text: "Nice fabric, true to size.", date: "1 week ago" }
    ]
  },
  {
    id: 5,
    name: "Linen Button-Down Shirt",
    category: "Shirts",
    price: 48,
    originalPrice: 62,
    rating: 4.4,
    reviewCount: 67,
    stock: 25,
    image: productPhoto("photo-1596755094514-f87e34085b2c"),
    colorImages: {
      White: productPhoto("photo-1596755094514-f87e34085b2c"),
      Beige: productPhoto("photo-1603252109303-2751441dd157"),
      Sage: productPhoto("photo-1603252109360-909baaf261c7"),
      SkyBlue: productPhoto("photo-1598033129183-c4f50c736f10")
    },
    colorSwatches: {
      White: "#f5f5f3",
      Beige: "#dcc7b8",
      Sage: "#a4b89a",
      SkyBlue: "#b9d8eb"
    },
    colorPriceAdjustments: {
      White: 0,
      Beige: 0,
      Sage: 2,
      SkyBlue: 2
    },
    sizePriceAdjustments: {
      XS: 0,
      S: 0,
      M: 0,
      L: 2,
      XL: 4
    },
    description: "A breathable linen shirt perfect for warm days. Features a relaxed fit, button-front closure, and a chest pocket.",
    specifications: {
      material: "100% linen",
      fit: "Relaxed fit",
      care: "Machine wash cold",
      style: "Button-down, short sleeve"
    },
    colors: ["White", "Beige", "Sage", "SkyBlue"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: null,
    reviews: [
      { author: "Julia S.", rating: 5, text: "So lightweight and perfect for summer.", date: "1 week ago" },
      { author: "Mark H.", rating: 4, text: "Great fabric, just what I needed for casual weekends.", date: "3 weeks ago" }
    ]
  },
  {
    id: 6,
    name: "Vintage Washed T-Shirt",
    category: "T-Shirts",
    price: 35,
    originalPrice: 45,
    rating: 4.6,
    reviewCount: 112,
    stock: 38,
    image: productPhoto("photo-1562157873-818bc0726f68"),
    colorImages: {
      Charcoal: productPhoto("photo-1562157873-818bc0726f68"),
      Olive: productPhoto("photo-1583744946564-b52d01e7f922"),
      Burgundy: productPhoto("photo-1611312449408-fcece27cdbb7"),
      Cream: productPhoto("photo-1521572163474-6864f9cf17ab")
    },
    colorSwatches: {
      Charcoal: "#36454f",
      Olive: "#6b8e23",
      Burgundy: "#722f37",
      Cream: "#f5f5f3"
    },
    colorPriceAdjustments: {
      Charcoal: 0,
      Olive: 0,
      Burgundy: 2,
      Cream: 1
    },
    sizePriceAdjustments: {
      S: 0,
      M: 0,
      L: 0,
      XL: 2,
      XXL: 4
    },
    description: "A lived-in vintage tee with dropped shoulders and a soft, washed feel. Made from ring-spun cotton for extra softness.",
    specifications: {
      material: "Cotton jersey",
      fit: "Relaxed fit",
      care: "Machine wash cold",
      style: "Crew neck, dropped shoulders"
    },
    colors: ["Charcoal", "Olive", "Burgundy", "Cream"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "SALE",
    reviews: [
      { author: "Chris N.", rating: 5, text: "Feels like a well-loved favorite already. Quality is great.", date: "6 days ago" },
      { author: "Patty D.", rating: 4, text: "Love the relaxed fit and fabric softness.", date: "2 weeks ago" }
    ]
  },
  {
    id: 7,
    name: "Classic Fit Polo",
    category: "Shirts",
    price: 42,
    originalPrice: 55,
    rating: 4.5,
    reviewCount: 93,
    stock: 31,
    image: productPhoto("photo-1620012253295-c15cc3e65df4"),
    colorImages: {
      Navy: productPhoto("photo-1620012253295-c15cc3e65df4"),
      White: productPhoto("photo-1586790170083-2f9ceadc732d"),
      Red: productPhoto("photo-1611312449408-fcece27cdbb7"),
      Black: productPhoto("photo-1620012253295-c15cc3e65df4")
    },
    colorSwatches: {
      Navy: "#24364d",
      White: "#f5f5f3",
      Red: "#c41e3a",
      Black: "#1f1f1f"
    },
    colorPriceAdjustments: {
      Navy: 0,
      White: 0,
      Red: 2,
      Black: 0
    },
    sizePriceAdjustments: {
      XS: 0,
      S: 0,
      M: 0,
      L: 0,
      XL: 2
    },
    description: "A timeless polo in breathable cotton pique. Features a ribbed collar and two-button placket for a clean look.",
    specifications: {
      material: "Cotton pique",
      fit: "Classic fit",
      care: "Machine wash gentle",
      style: "Polo collar, short sleeve"
    },
    colors: ["Navy", "White", "Red", "Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: null,
    reviews: [
      { author: "Tom B.", rating: 5, text: "Great go-anywhere polo. Fabric is substantial and holds shape.", date: "1 week ago" },
      { author: "Steve J.", rating: 4, text: "Classic style, good colors. Fits as expected.", date: "3 weeks ago" }
    ]
  },
  {
    id: 8,
    name: "Long-Sleeve Henley Shirt",
    category: "Shirts",
    price: 38,
    originalPrice: 48,
    rating: 4.3,
    reviewCount: 56,
    stock: 33,
    image: productPhoto("photo-1611312449408-fcece27cdbb7"),
    colorImages: {
      HeatherGray: productPhoto("photo-1562157873-818bc0726f68"),
      Burgundy: productPhoto("photo-1611312449408-fcece27cdbb7"),
      Navy: productPhoto("photo-1620012253295-c15cc3e65df4"),
      White: productPhoto("photo-1521572163474-6864f9cf17ab")
    },
    colorSwatches: {
      HeatherGray: "#999999",
      Burgundy: "#722f37",
      Navy: "#24364d",
      White: "#f5f5f3"
    },
    colorPriceAdjustments: {
      HeatherGray: 0,
      Burgundy: 2,
      Navy: 0,
      White: 0
    },
    sizePriceAdjustments: {
      XS: 0,
      S: 0,
      M: 0,
      L: 2,
      XL: 4
    },
    description: "A relaxed Henley shirt with a buttoned placket and soft cotton jersey. Great for layering or wearing solo.",
    specifications: {
      material: "Cotton jersey",
      fit: "Relaxed fit",
      care: "Machine wash cold",
      style: "Crew neck, long sleeve, 3-button placket"
    },
    colors: ["HeatherGray", "Burgundy", "Navy", "White"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: null,
    reviews: [
      { author: "Kevin M.", rating: 5, text: "Perfect transitional piece. Fabric is soft and durable.", date: "2 weeks ago" },
      { author: "Andy L.", rating: 4, text: "Good quality for the price. I layer it under jackets often.", date: "1 month ago" }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    author: "Jessica Chen",
    role: "Stylist",
    text: "Marketly's collection makes building capsule wardrobes effortless. The colors and sizing are spot on.",
    image: "https://placehold.co/100x100/1f2937/ffffff?text=JC"
  },
  {
    id: 2,
    author: "Marcus Johnson",
    role: "Boutique Buyer",
    text: "The quality of tees and shirts is exceptional. Fabric choices and attention to detail really stand out.",
    image: "https://placehold.co/100x100/2563eb/ffffff?text=MJ"
  },
  {
    id: 3,
    author: "Elena Rodriguez",
    role: "Creative Director",
    text: "The variety of colors and fits makes it easy to find exactly what I need. Great value for premium basics.",
    image: "https://placehold.co/100x100/dc2626/ffffff?text=ER"
  }
];

export const faqs = [
  {
    id: 1,
    question: "How do I choose the right size for t-shirts and shirts?",
    answer: "Check the size guide on each product page for exact measurements. Our tees have a relaxed fit unless noted, while polos and button-downs are tailored differently."
  },
  {
    id: 2,
    question: "Are the t-shirts pre-shrunk?",
    answer: "Yes, most of our tees are pre-shrunk. However, we still recommend cold machine wash and low tumble dry to maintain shape over time."
  },
  {
    id: 3,
    question: "Do colors match the photos accurately?",
    answer: "We photograph each style in natural light to ensure color accuracy. Monitor settings can cause minor variations on screen."
  },
  {
    id: 4,
    question: "How do I care for linen and cotton shirts?",
    answer: "Machine wash cold on gentle cycle, tumble dry low, and iron on medium heat if needed. Linen improves with each wash."
  }
];

export const categories = ["All", ...new Set(products.map((product) => product.category))];
export const colors = [...new Set(products.flatMap((product) => product.colors))];
export const sizes = [...new Set(products.flatMap((product) => product.sizes))];
