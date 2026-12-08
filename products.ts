export type CategoryId = "summer" | "winter" | "plain" | "print";

export type ProductColor = { name: string; hex: string };

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  categories: CategoryId[];
  colors: ProductColor[];
  description: string;
  bestSeller?: boolean;
};

export const img = (id: number, w = 900, h?: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${
    h ? `&h=${h}&fit=crop` : ""
  }`;

export const FILTERS: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "summer", label: "طرح صيفية" },
  { id: "winter", label: "طرح شتوية" },
  { id: "plain", label: "ألوان سادة" },
  { id: "print", label: "مطبوعات" },
];

export const products: Product[] = [
  {
    id: "black-red-roses",
    name: "طرح أسود بورود حمراء",
    price: 350,
    image: "https://i.postimg.cc/6Qj2Sgj2/FB-IMG-1796558624118.jpg",
    categories: ["print", "summer"],
    colors: [
      { name: "أسود", hex: "#1A1A1A" },
      { name: "أحمر", hex: "#B3262E" },
      { name: "أبيض مكسور", hex: "#F3ECE0" },
    ],
    description:
      "خامة ناعمة بملمس حريري، ورود حمراء على خلفية سوداء أنيقة، ألوان ثابتة مناسبة للمناسبات واللبس اليومي",
    bestSeller: true,
  },
  {
    id: "colorful-leaves",
    name: "طرح أوراق ملونة",
    price: 300,
    image: "https://i.postimg.cc/fy3b6b3H/FB-IMG-1796558618885.jpg",
    categories: ["print", "summer"],
    colors: [
      { name: "أخضر", hex: "#6B705C" },
      { name: "وردي", hex: "#E8B4B8" },
      { name: "بيج", hex: "#E3D3BC" },
    ],
    description:
      "نقشة أوراق مبهجة بألوان متناسقة، خامة خفيفة ومريحة لإطلالة يومية مشرقة",
  },
  {
    id: "zebra",
    name: "طرح زيبرا",
    price: 400,
    image: "https://i.postimg.cc/nhnXLpND/FB-IMG-1796558607431.jpg",
    categories: ["print", "winter"],
    colors: [
      { name: "أسود", hex: "#1A1A1A" },
      { name: "أبيض", hex: "#F5F5F5" },
      { name: "رمادي", hex: "#B9B6B3" },
    ],
    description:
      "نقشة زيبرا جريئة وعصرية، خامة فاخرة بثبات عالٍ في اللون تناسب إطلالاتك المميزة",
    bestSeller: true,
  },
  {
    id: "red-leaves",
    name: "طرح أوراق حمراء",
    price: 350,
    image: "https://i.postimg.cc/MTfTLTfQ/FB-IMG-1796558602037.jpg",
    categories: ["print", "summer"],
    colors: [
      { name: "أحمر", hex: "#9B1B30" },
      { name: "عنابي", hex: "#5E1224" },
      { name: "وردي", hex: "#E8B4B8" },
    ],
    description:
      "أوراق حمراء متدرجة على خلفية هادئة، قطعة تضيف دفئًا وأناقة لكل إطلالة",
    bestSeller: true,
  },
  {
    id: "orange-flowers",
    name: "طرح زهور برتقالية",
    price: 300,
    image: "https://i.postimg.cc/2875Mgyd/FB-IMG-1796558593453.jpg",
    categories: ["print", "summer"],
    colors: [
      { name: "برتقالي", hex: "#D97D36" },
      { name: "خوخي", hex: "#E8AFA0" },
      { name: "كريمي", hex: "#F5EBDD" },
    ],
    description:
      "زهور برتقالية نابضة بالحياة، خامة ناعمة وخفيفة مثالية لأجواء الصيف",
  },
  {
    id: "gray-classic",
    name: "طرح رمادي كلاسيك",
    price: 450,
    image: "https://i.postimg.cc/8CDjjDY3/FB-IMG-1796558587976.jpg",
    categories: ["plain", "winter"],
    colors: [
      { name: "رمادي", hex: "#8A8D93" },
      { name: "فحمي", hex: "#4A4A4A" },
      { name: "بيج", hex: "#E3D3BC" },
    ],
    description:
      "رمادي هادئ بدرجة كلاسيكية تناسب كل الألوان، خامة راقية وثبات ممتاز للاستخدام اليومي",
    bestSeller: true,
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const formatPrice = (n: number) => `${n.toLocaleString("en-US")} جنيه مصري`;
