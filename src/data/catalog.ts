export const PRODUCT_IMG_BASE = "/assets/products/";
export const SUIT_REMOTE_BASE = "https://www.kurtusa.com/wp-content/uploads/2025/09/";

export const formatMoney = (n: number): string => "$" + n.toLocaleString("en-US");

export interface NeedItem {
  t: string;
  d: string;
  img: string;
  photo?: string;
  lvl: number;
  go?: string;
}

export interface SleeveStage {
  stage: string;
  name: string;
  img: string;
  lvl: number;
  price: number | null;
  from?: boolean;
  d: string;
}

export interface SuitItem {
  name: string;
  img: string;
  price: string;
  best: string;
  fall: string;
}

export const STAGES = ["All", "Puppy", "Young dog", "Adult", "Handling"] as const;
export type StageFilter = (typeof STAGES)[number];
export type ProductStage = Exclude<StageFilter, "All">;

export interface Product {
  id: string;
  name: string;
  stage: ProductStage;
  price: number | null;
  from?: boolean;
  img: string;
  tag?: string;
}

export interface CartItem extends Product {
  price: number;
  qty: number;
}

export const NEEDS: NeedItem[] = [
  {
    t: "Puppy & young dog",
    d: "Soft sleeves, tugs and pillows to build a full, confident grip.",
    img: "e9650b9f",
    lvl: 1,
    go: "#sleeves",
  },
  {
    t: "Adult bite work",
    d: "Hard sleeves and plastic covers for full-power bites on the arm.",
    img: "5493341e",
    lvl: 2,
    go: "#sleeves",
  },
  {
    t: "Full-body decoy",
    d: "Demanet suits and bite pants when the dog can target anywhere.",
    img: "",
    photo: "photos/d2ed3df7.webp",
    lvl: 3,
    go: "#demanet",
  },
  {
    t: "Handling & control",
    d: "Leather and Biothane leads and lines that hold when it counts.",
    img: "6b740385",
    lvl: 0,
  },
];

export const SLEEVES: SleeveStage[] = [
  {
    stage: "Puppy",
    name: "Puppy Sleeve",
    img: "e9650b9f",
    lvl: 1,
    price: null,
    d: "A soft, forgiving bite surface for first grips. Builds confidence and a full mouth before any pressure is added.",
  },
  {
    stage: "Young dog",
    name: "Young Dog Sleeve",
    img: "75af183c",
    lvl: 2,
    price: null,
    d: "Firmer core and a defined bite area as the grip gets fuller and the dog starts to drive into the sleeve.",
  },
  {
    stage: "Intermediate",
    name: "Sleeve + Plastic Forearm Cover",
    img: "023716e7",
    lvl: 3,
    price: 65,
    from: true,
    d: "A hard plastic cover goes over the forearm when bite power climbs — the point where bruises start without it.",
  },
  {
    stage: "Adult",
    name: "Adult Hard Sleeve",
    img: "5493341e",
    lvl: 4,
    price: null,
    d: "Full-power bites from a finished dog. Maximum forearm and elbow coverage for the decoy taking them.",
  },
];

export const SUITS: SuitItem[] = [
  {
    name: "PSA Demanet Suit",
    img: "psa-demanet-suit-1.webp",
    price: "$1,695",
    best: "PSA trials and heavy decoy work",
    fall: "photos/d2ed3df7.webp",
  },
  {
    name: "Demanet Kimono Suit",
    img: "demanet-kimono-suit-1.webp",
    price: "$1,495 – $1,615",
    best: "Kimono cut — sizes and options vary",
    fall: "photos/d2ed3df7.webp",
  },
  {
    name: "Competition Suit",
    img: "competition-1.webp",
    price: "See options",
    best: "Trial and competition decoys",
    fall: "photos/b992218d.webp",
  },
  {
    name: "Semi-Competition Suit",
    img: "semi-competition-1.webp",
    price: "See options",
    best: "Moving from training into trial work",
    fall: "photos/b992218d.webp",
  },
  {
    name: "Demanet Bite Pants",
    img: "demanet-pant-1.webp",
    price: "See options",
    best: "Leg protection to pair with a jacket",
    fall: "photos/d2ed3df7.webp",
  },
];

export const PRODUCTS: Product[] = [
  { id: "tug2", name: "Two-Handle Jute Tug", stage: "Puppy", price: 18, img: "4bde9286", tag: "Bestseller" },
  { id: "tug1", name: "Jute Tug, Single Handle", stage: "Puppy", price: null, img: "c53885bd" },
  { id: "pil1", name: "Bite Pillow, Three Handles", stage: "Puppy", price: null, img: "fc2d4c59" },
  { id: "pil2", name: "Bite Pillow, Red", stage: "Young dog", price: null, img: "437a2d42" },
  { id: "slv1", name: "Young Dog Sleeve", stage: "Young dog", price: null, img: "e9650b9f" },
  { id: "dev1", name: "Jute Bite Developer", stage: "Young dog", price: null, img: "d1c7ac54" },
  { id: "wed1", name: "Jute Bite Wedge", stage: "Young dog", price: null, img: "916b1279" },
  { id: "cov1", name: "Sleeve with Plastic Forearm Cover", stage: "Adult", price: 65, from: true, img: "023716e7", tag: "Cover from $65" },
  { id: "cov2", name: "Hard Sleeve, Black Cover", stage: "Adult", price: null, img: "5493341e" },
  { id: "ld1", name: "Braided Leather Lead", stage: "Handling", price: null, img: "6b740385" },
  { id: "ld2", name: "Biothane Lead", stage: "Handling", price: null, img: "dab6bbef" },
  { id: "ln1", name: "Leather Tracking Line", stage: "Handling", price: null, img: "d1f59286" },
];
