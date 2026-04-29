import catDoorLocks from "@/assets/cat-door-locks.jpg";
import catFittingAcc from "@/assets/cat-fitting-acc.jpg";
import catFurnitureAcc from "@/assets/cat-furniture-acc.jpg";
import catGlassDoor from "@/assets/cat-glass-door.jpg";
import catShelfBrackets from "@/assets/cat-shelf-brackets.jpg";
import catKnobHandles from "@/assets/cat-knob-handles.jpg";
import catCabinetHandles from "@/assets/cat-cabinet-handles.jpg";
import catDoorHandles from "@/assets/cat-door-handles.jpg";
import catStudMirror from "@/assets/cat-stud-mirror.jpg";
import catSignPlates from "@/assets/cat-sign-plates.jpg";

/* ---------------- AUTO LOAD ALL PRODUCT IMAGES ---------------- */

const productImages = import.meta.glob(
  "/src/assets/products/**/*.{png,jpg,jpeg,JPG,JPEG,PNG,webp,jfif}",
  { eager: true }
);

export const getImages = (categorySlug: string, subSlug: string): string[] => {
  return Object.entries(productImages)
    .filter(([path]) =>
      path.includes(`/products/${categorySlug}/${subSlug}/`)
    )
    .map(([, module]: any) => module.default);
};

/* ---------------- TYPES ---------------- */

export interface SubCategory {
  name: string;
  slug: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  icon: string;
  subCategories: SubCategory[];
}

/* ---------------- DATA ---------------- */

export const categories: Category[] = [
  {
    name: "Door Locks",
    slug: "door-locks",
    image: catDoorLocks,
    icon: "🔒",
    subCategories: [
      { name: "Dead Lock", slug: "dead-lock" },
      { name: "Drawer Lock", slug: "drawer-lock" },
      { name: "Mortise Lock", slug: "mortise-lock" },
      { name: "Tubular Lock", slug: "tubular-lock" },
    ],
  },
  {
    name: "Fitting Accessories",
    slug: "fitting-accessories",
    image: catFittingAcc,
    icon: "⚙️",
    subCategories: [
      { name: "Auto Hinges", slug: "auto-hinges" },
      { name: "Castor Wheel", slug: "castor-wheel" },
      { name: "Door Closer", slug: "door-closer" },
      { name: "Door Magnet", slug: "door-magnet" },
      { name: "Gas Pump", slug: "gas-pump" },
      { name: "Glass Shelf", slug: "glass-shelf" },
      { name: "Hinges", slug: "hinges" },
      { name: "Kitchen Jali", slug: "kitchen-jali" },
      { name: "Push Magnet", slug: "push-magnet" },
      { name: "Sofa SS TU", slug: "sofa-ss-tu" },
      { name: "Tower Bolt", slug: "tower-bolt" },
    ],
  },
  {
    name: "Furniture Accessories",
    slug: "furniture-accessories",
    image: catFurnitureAcc,
    icon: "🪑",
    subCategories: [
      { name: "Aluminium Profile", slug: "aluminium-profile" },
      { name: "Baby Latch", slug: "baby-latch" },
      { name: "Cable Manager", slug: "cable-manager" },
      { name: "Conceal Door Chain", slug: "conceal-door-chain" },
      { name: "Conceal Socket", slug: "conceal-socket" },
      { name: "CPU Trolley", slug: "cpu-trolley" },
      { name: "Door Chain", slug: "door-chain" },
      { name: "Door Guard", slug: "door-guard" },
      { name: "Door Slider", slug: "door-slider" },
      { name: "Dustbin Holder", slug: "dustbin-holder" },
      { name: "Folding Table Bracket", slug: "folding-table-bracket" },
      { name: "Indic", slug: "indic" },
      { name: "Key Whole", slug: "key-whole" },
      { name: "L Key Lock Brass", slug: "l-key-lock-brass" },
      { name: "L Key Lock", slug: "l-key-lock" },
      { name: "Locking Stand", slug: "locking-stand" },
    ],
  },
  {
    name: "Glass Door Fittings",
    slug: "glass-door-fittings",
    image: catGlassDoor,
    icon: "🚪",
    subCategories: [
      { name: "Floor Spring", slug: "floor-spring" },
      { name: "Glass Accessories", slug: "glass-accessories" },
      { name: "Glass Connector", slug: "glass-connector" },
      { name: "Glass Handle", slug: "glass-handle" },
      { name: "Glass Hinges", slug: "glass-hinges" },
      { name: "Glass Lock", slug: "glass-lock" },
      { name: "Glass Sliding Fittings", slug: "glass-sliding-fittings" },
      { name: "Patch Fitting", slug: "patch-fitting" },
      { name: "PVC Seal", slug: "pvc-seal" },
    ],
  },
  {
    name: "Glass Shelf Brackets",
    slug: "glass-shelf-brackets",
    image: catShelfBrackets,
    icon: "📐",
    subCategories: [
      { name: "Aluminium F Bracket", slug: "aluminium-f-bracket" },
      { name: "Patti Bracket (Ivory)", slug: "patti-bracket-ivory" },
      { name: "Round D Bracket", slug: "round-d-bracket" },
      { name: "SS F Bracket", slug: "ss-f-bracket" },
      { name: "SS Mass Bracket", slug: "ss-mass-bracket" },
      { name: "SS Folding Bracket", slug: "ss-folding-bracket" },
      { name: "SS U Bracket", slug: "ss-u-bracket" },
    ],
  },
  {
    name: "Knob & Kadi Handles",
    slug: "knob-kadi-handles",
    image: catKnobHandles,
    icon: "🔘",
    subCategories: [
      { name: "Kadi Handle", slug: "kadi-handle" },
      { name: "Knob", slug: "knob" },
      { name: "Profile Handles", slug: "profile-handles" },
    ],
  },
  {
    name: "S.S Cabinet Handles",
    slug: "ss-cabinet-handles",
    image: catCabinetHandles,
    icon: "🗄️",
    subCategories: [
      { name: "HHD 2T Handle", slug: "hhd-2t-handle" },
      { name: "KIT Kat Handle", slug: "kit-kat-handle" },
      { name: "Oval 2T Handle", slug: "oval-2t-handle" },
      { name: "Rod H Handle", slug: "rod-h-handle" },
      { name: "Round C Handle", slug: "round-c-handle" },
      { name: "Round D Handle", slug: "round-d-handle" },
      { name: "Square D Handle", slug: "square-d-handle" },
    ],
  },
  {
    name: "S.S Door Handles",
    slug: "ss-door-handles",
    image: catDoorHandles,
    icon: "🚪",
    subCategories: [
      { name: "Decorative Handle", slug: "decorative-handle" },
      { name: "Double D", slug: "double-d" },
      { name: "H.D Type S.S Handle", slug: "h.d-type-s.s-handle" },
      { name: "Rectangle Type Handle", slug: "rectangle-type-handle" },
      { name: "Round Decorative Handle", slug: "round-decorative-handle" },
      { name: "Square SS Type Handle", slug: "square-ss-type-handle" },
    ],
  },
  {
    name: "S.S Stud Cap & Mirror Holders",
    slug: "ss-stud-cap-mirror-holders",
    image: catStudMirror,
    icon: "🪞",
    subCategories: [
      { name: "Mirror Cap", slug: "mirror-cap" },
      { name: "Mirror Holder", slug: "mirror-holder" },
      { name: "S.S Stud", slug: "s.s-stud" },
    ],
  },
  {
    name: "Sign Plates",
    slug: "sign-plates",
    image: catSignPlates,
    icon: "🪧",
    subCategories: [
      { name: "Consulting Plate", slug: "consulting-plate" },
      { name: "Dangerous Plate", slug: "dangerous-plate" },
      { name: "Keep Shoes Out Plate", slug: "keep-shoes-out-plate" },
      { name: "Male / Female Plate", slug: "male-female-plate" },
      { name: "No Mobile Plate", slug: "no-mobile-plate" },
      { name: "No Photography Plate", slug: "no-photography-plate" },
      { name: "No Smoking Plate", slug: "no-smoking-plate" },
      { name: "No Spitting Plate", slug: "no-spitting-plate" },
      { name: "No Entry Plate", slug: "no-entry-plate" },
      { name: "Push Pull Plate", slug: "push-pull-plate" },
      { name: "Reception Plate", slug: "reception-plate" },
      { name: "Toilet Plate", slug: "toilet-plate" },
    ],
  },
];

/* ---------------- HELPERS ---------------- */

export const WHATSAPP_NUMBER = "918055559501";

export const getWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const findCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);

export const findSubCategory = (catSlug: string, subSlug: string) => {
  const cat = findCategory(catSlug);
  return cat?.subCategories.find((s) => s.slug === subSlug);
};