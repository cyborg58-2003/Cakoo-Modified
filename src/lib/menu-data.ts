import lotus from "@/assets/cake-lotus.jpg";
import ferrero from "@/assets/cake-ferrero.jpg";
import kitkat from "@/assets/cake-kitkat.jpg";
import cheesecake from "@/assets/cake-cheesecake.jpg";
import mud from "@/assets/cake-mud.jpg";
import tiramisu from "@/assets/cake-tiramisu.jpg";
import caramel from "@/assets/cake-caramel.jpg";
import lava from "@/assets/cake-lava.jpg";
import blackforest from "@/assets/cake-blackforest.jpg";
import redVelvet from "@/assets/hero-red-velvet.jpg";
import chocolate from "@/assets/hero-chocolate.jpg";
import pistachio from "@/assets/hero-pistachio.jpg";
import donutsImg from "@/assets/donuts.jpg";
import browniesImg from "@/assets/brownies.jpg";
import macaronsImg from "@/assets/macarons.jpg";
import muffinsImg from "@/assets/muffins.jpg";
import sundaeImg from "@/assets/sundae.jpg";
import jarsImg from "@/assets/jar-cakes.jpg";

import type { Product } from "@/components/ProductCard";

export const cakesWorld: Product[] = [
  { name: "Lotus Cake", price: "Rs. 2,590", image: lotus },
  { name: "Belgium Malt", price: "Rs. 2,480", image: chocolate },
  { name: "Ferrero Rocher Cake", price: "Rs. 2,480", image: ferrero },
  { name: "Nutella Cake", price: "Rs. 2,750", image: chocolate },
  { name: "Red Velvet Cake", price: "Rs. 2,150", image: redVelvet },
  { name: "Kit Kat Cake", price: "Rs. 2,350", image: kitkat },
  { name: "Fudge Cake", price: "Rs. 2,350", image: mud },
  { name: "Chocolate Mousse", price: "Rs. 2,350", image: chocolate },
  { name: "NY Cheese Cake", price: "Rs. 3,800", image: cheesecake },
  { name: "Pine Apple", price: "Rs. 2,350", image: cheesecake },
  { name: "Black Forest Cake", price: "Rs. 2,350", image: blackforest },
  { name: "Cadbury Cake", price: "Rs. 2,350", image: chocolate },
];

export const specialCakes: Product[] = [
  { name: "Pistachio Cake", price: "Rs. 2,850", image: pistachio, badge: "Popular", description: "Nutty, buttery layers with silky pistachio cream." },
  { name: "Mud Cake", price: "Rs. 2,350", image: mud, description: "Deep, dense chocolate with a fudgy heart." },
  { name: "Lava Cake", price: "Rs. 2,350", image: lava, description: "Warm molten center that flows on the first cut." },
  { name: "Tiramisu Cake", price: "Rs. 2,350", image: tiramisu, description: "Espresso-soaked sponge with mascarpone clouds." },
  { name: "Salted Caramel Cake", price: "Rs. 2,480", image: caramel, description: "Buttery caramel drip with a whisper of sea salt." },
];

export const donutFlavors = ["Chocolate", "Cotton Candy", "Ferrero Rocher", "Kit Kat", "Lotus", "Matt Chocolate", "Nutella", "Oreo", "Glazzy", "Strawberry"];
export const donutList: Product[] = donutFlavors.map((f) => ({ name: `${f} Donut`, price: "Rs. 190", image: donutsImg }));

const brownieFlavors = ["Chocolate", "Nutella", "Fudge", "Belgian Malt", "Walnut", "Special", "Cadbury"];
export const brownieList: Product[] = brownieFlavors.map((f) => ({ name: `${f} Brownie`, price: "Rs. 230", image: browniesImg }));

export const macaronsCookies: Product[] = [
  { name: "Macarons (Pack of 6)", price: "Rs. 350", image: macaronsImg },
  { name: "Cookies", price: "Rs. 250", image: macaronsImg },
];

export const muffinsTarts: Product[] = [
  { name: "Muffins", price: "Rs. 290", image: muffinsImg },
  { name: "Tarts", price: "Rs. 190", image: muffinsImg },
  { name: "Banana / Carrot Bread", price: "Rs. 150", image: muffinsImg },
  { name: "Cup Cakes", price: "Rs. 230", image: muffinsImg },
];

const sundaeFlavors = ["Red Velvet", "Three Milk", "Nutella", "Lotus", "Pistachio"];
export const sundaeList: Product[] = sundaeFlavors.map((f) => ({ name: `${f} Sundae`, price: "Rs. 370", image: sundaeImg }));

export const jarCakeImage = jarsImg;
export const jarFlavors = ["Lotus", "Three Milk", "Chocolate"];
export const jarSizes = [
  { label: "S", price: "Rs. 690" },
  { label: "M", price: "Rs. 1,250" },
  { label: "L", price: "Rs. 2,480" },
];

export const homeMenuPreview = {
  "Cakes World": cakesWorld.slice(0, 6),
  "Special Cakes": specialCakes.slice(0, 6),
  "Donuts": donutList.slice(0, 6),
  "Brownies": brownieList.slice(0, 6),
} as const;

export const fullMenuCategories = [
  "Cakes World",
  "Dream Cakes",
  "Special Cakes",
  "Donuts",
  "Brownies",
  "Macarons & Cookies",
  "Muffins & Tarts",
  "Sundae",
] as const;

export function getCategoryProducts(cat: string): Product[] {
  switch (cat) {
    case "Cakes World": return cakesWorld;
    case "Special Cakes": return specialCakes;
    case "Donuts": return donutList;
    case "Brownies": return brownieList;
    case "Macarons & Cookies": return macaronsCookies;
    case "Muffins & Tarts": return muffinsTarts;
    case "Sundae": return sundaeList;
    default: return [];
  }
}
