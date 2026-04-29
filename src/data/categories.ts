import catDoorLocks from "@/assets/cat-door-locks.png";
import catFittingAcc from "@/assets/cat-fitting-acc.png";
import catFurnitureAcc from "@/assets/cat-furniture-acc.png";
import catGlassDoor from "@/assets/cat-glass-door.png";
import catShelfBrackets from "@/assets/cat-shelf-brackets.png";
import catKnobHandles from "@/assets/cat-knob-handles.png";
import catCabinetHandles from "@/assets/cat-cabinet-handles.png";
import catDoorHandles from "@/assets/cat-door-handles.png";
import catStudMirror from "@/assets/cat-stud-mirror.png";
import catSignPlates from "@/assets/cat-sign-plates.png";

/* ---------------- AUTO LOAD ALL PRODUCT IMAGES ---------------- */

const productImages = import.meta.glob(
  "../assets/products/**/*.{png,jpg,jpeg,JPG,JPEG,PNG,webp,jfif}",
  { eager: true }
);

/* ---------------- AUTO LOAD SUBCATEGORY IMAGES ---------------- */

const subCategoryImages = import.meta.glob(
  "../assets/subcategories/**/*.{png,jpg,jpeg,webp}",
  { eager: true }
);

export const getSubCategoryImage = (categorySlug: string, subSlug: string) => {
  const entry = Object.entries(subCategoryImages).find(([path]) =>
    path.includes(`/subcategories/${categorySlug}/${subSlug}`)
  );

  return entry ? (entry[1] as any).default : null;
};

export const getImages = (categorySlug: string, subSlug: string) => {
  return Object.entries(productImages)
    .filter(([path]) =>
      path.includes(`/products/${categorySlug}/${subSlug}/`)
    )
    .map(([path, module]: any) => {
      const fileName = path.split("/").pop()?.split(".")[0] || "";

      const name = fileName
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

      return {
  name,
  image: module.default,
  code: fileName.toUpperCase(),
};
    });
};

/* ---------------- TYPES ---------------- */

export interface SubCategory {
  name: string;
  slug: string;

  // Optional product-specific fields
  finishes?: string[];
  sizes?: string[];
  thickness?: string[];
  material?: string[];
  productCode?: string;
  description?: string;
  capacity?: string[]
  specifications?: string[];
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  icon: string;
  description?: string;     // future use
  finishes?: string[];
  sizes?: string[];
  specifications?: string[];// future use
  subCategories: SubCategory[];
}

/* ---------------- DATA (YOUR ORIGINAL DATA — UNTOUCHED) ---------------- */

export const categories: Category[] = [
  {
    name: "Door Locks",
    slug: "door-locks",
    image: catDoorLocks,
    icon: "🔒",
    specifications: [
    "Advanced Multi-Rod Bolt System for Maximum Security",
    "Precision-Engineered Brass Cylinder with Star Keys",
    "Ultra-Durable Steel Body with Anti-Corrosive Coating",
    "Smooth Latch Operation Tested for High-Frequency Use",
    "Universal Compatibility for Wooden and Metal Doors",
    "Complete Kit with High-Security Computerized Keys"
  ],
    subCategories: [
      { name: "Dead Lock", slug: "dead-lock"},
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
      { name: "Auto Hinges", slug: "auto-hinges", 
        specifications: ["Soft-Close Technology for Silent, Slam-Free Closing.",
"Corrosion-Resistant SS Body for Kitchen & Bathroom.",
"Easy Clip-On Mechanism for Fast Tool-Free Install.",
"Tested for 50,000+ Opening and Closing Cycles."] },
      { name: "Castor Wheel", slug: "castor-wheel",
        specifications: ["360° Smooth Swivel for Effortless Mobility.",
          "Floor-Friendly Polymer to Prevent Scratches & Marks.",
          "Heavy-Load Capacity for Furniture & Trolleys.",
          "Available with Locking Brake for Instant Stability.",
        ]
       },
      { name: "Door Closer", slug: "door-closer" ,
        specifications: ["Precision Dual-Speed Control for Latching & Closing.",
          "Fire-Rated Aluminum Body for Commercial Safety.",
          "Leak-Proof Hydraulic System for Long-Life Use.",
          "Universal Fitting for Both Left & Right Hand Doors.",
        ]
      },
      { name: "Door Magnet", slug: "door-magnet" , specifications: [
    "High-Strength Magnetic Grip Keeps Doors Secure.",
    "Sleek Decorative Body in Premium Metal Finishes.",
    "Protects Walls and Handles from Impact Damage.",
    "Easy Floor or Wall Mount Installation."
  ]},
      { name: "Gas Pump", slug: "gas-pump", 
        specifications: ["Smooth Nitrogen-Action for Effortless Lifting.",
          "Available in Various Capacities (10kg to 25kg).",
          "Silent Buffer Action at the End of Movement.",
          "Heavy-Duty Brackets Included for Solid Mounting.",
        ] },
      
      { name: "Hinges", slug: "hinges",
        specifications: ["High-Grade Stainless Steel for Total Rust Protection.",
          "Friction-Free Pin for Quiet and Smooth Movement.",
          "Deep Counter-Sunk Holes for Flush Screw Fitting.",
          "Architectural Thickness for Heavy Door Support.",
        ]
       },
      { name: "Kitchen Jali", slug: "kitchen-jali" ,
  specifications: [
    "High-Flow Anti-Clog Design for Rapid Drainage.",
    "Built-in Cockroach & Odor Trap for Hygiene.",
    "Mirror-Finish SS Material Resistant to Chemicals.",
    "Removable Grating for Fast and Easy Cleaning.",
  ]},
      { name: "Push Magnet", slug: "push-magnet" ,
  specifications: [
    "Minimalist Push-to-Open System (No Handle Needed).",
    "Powerful Spring Ejector for Large Cabinet Doors.",
    "Adjustable Magnet Tip for Precise Gap Alignment.",
    "Durable Housing Built for High-Frequency Daily Use."
  ] },
      { name: "Sofa SS TU", slug: "sofa-ss-tu" ,
  specifications: [
    "High-Capacity Steel Supports Heavy Furniture Loads.",
    "Contemporary Tapered Design with Chrome Finish.",
    "Floor-Safe Base Pad to Eliminate Scuff Marks.",
    "Rust-Proof Material Suitable for All Environments.",
    "Easy 4-screw mounting system."
  ] },
      { name: "Tower Bolt", slug: "tower-bolt" ,
  specifications: [
    "Solid Extruded Rod for Reliable Manual Security.",
    "Classic Sliding Action with Secure Locking Notch.",
    "Premium Satin Finish to Match Your Door Decor.",
    "Available in Various Lengths for Doors & Windows.",
  ] },
    ],
  },
  {
    name: "Furniture Accessories",
    slug: "furniture-accessories",
    image: catFurnitureAcc,
    icon: "🪑",
    subCategories: [
      {
  name: "Aluminium Profile",
  slug: "aluminium-profile",
  specifications: [
    "Handle-less Minimalist Look for Modern Kitchens",
    "Scratch-Resistant Anodized Aluminium Finish",
    "Precision Edge Cutting for a Seamless Cabinet Fit",
    "Available in Silver, Black, and Champagne Gold"
  ]
},
      {
  name: "Baby Latch",
  slug: "baby-latch",
  specifications: [
    "Compact Security Solution for Cabinets & Drawers",
    "Smooth Spring-Action for Instant Manual Locking",
    "Rust-Proof Coating for Long-Term Durability"
  ]
},
      {
  name: "Cable Manager",
  slug: "cable-manager",
  specifications: [
    "Organizes Desktop Wires for a Clean Workspace",
    "Flexible Brush Opening for Multiple Thick Cables",
    "Easy Snap-Fit Installation into Standard Desk Holes"
  ]
},
      {
  name: "Conceal Door Chain",
  slug: "conceal-door-chain",
  specifications: [
    "Hidden Security Design Maintains Door Aesthetics",
    "Heavy-Duty High-Tensile Steel Safety Chain",
    "Allows Safe Identification Before Fully Opening"
  ]
},
      {
  name: "Conceal Socket",
  slug: "conceal-socket",
  specifications: [
    "Discreet In-Furniture Mounting for Power Access",
    "Dust-Proof Cover Plate with Premium Metal Finish",
    "Sleek Flush-Mount Design for Desks and Units"
  ]
},
      {
  name: "CPU Trolley",
  slug: "cpu-trolley",
  specifications: [
    "Adjustable Width to Fit Any Desktop PC Tower",
    "Elevates CPU for Better Airflow and Less Dust",
    "Locking Castor Wheels for Mobility and Stability"
  ]
},
      {
  name: "Door Chain",
  slug: "door-chain",
  specifications: [
    "Essential Security Layer for Main Entry Doors",
    "Reinforced Links with High Break-Strength Steel",
    "Architectural Finish to Match Door Handles"
  ]
},
      {
  name: "Door Guard",
  slug: "door-guard",
  specifications: [
    "Solid Swing-Arm Design for Reinforced Safety",
    "Anti-Tamper Lock Feature for Peace of Mind",
    "Precision-Machined Zinc Body for Daily Use"
  ]
},
      {
  name: "Door Slider",
  slug: "door-slider",
  specifications: [
    "Heavy-Duty Track Roller for Smooth Sliding Action",
    "Weight-Balanced Design for Silent Door Travel",
    "Tested for High-Frequency Commercial Use"
  ]
},
      {
  name: "Dustbin Holder",
  slug: "dustbin-holder",
  specifications: [
    "Under-Sink Space-Saving Pull-Out Mechanism",
    "Heavy-Duty Wire Construction with Anti-Rust Coat",
    "Smooth Glide Tracks for Easy Trash Access"
  ]
},
      {
  name: "Folding Table Bracket",
  slug: "folding-table-bracket",
  specifications: [
    "Space-Saving Design Folds Flat Against the Wall",
    "High-Load Steel Supports Up to 50kg per Pair",
    "One-Click Lock System for Secure Use"
  ]
},
      {
  name: "Indic",
  slug: "indic",
  specifications: [
    "Occupied/Vacant Color Indicator for Bathrooms",
    "Emergency Outside Release for Added Safety",
    "Smooth Internal Thumb-Turn for Easy Operation"
  ]
},
      {
  name: "Key Whole",
  slug: "key-whole",
  specifications: [
    "Decorative Cover Plate for a Professional Look",
    "Protects Door Wood from Key Scratches",
    "Available in Multiple Finishes (Gold, SS, Black)"
  ]
},
      {
  name: "L Key Lock",
  slug: "l-key-lock",
  specifications: [
    "Traditional High-Security Internal Locking",
    "Solid Brass/Metal Construction for Strength",
    "Precision-Cut Keys for Jam-Free Movement"
  ]
},
      
      {
  name: "Locking Stand",
  slug: "locking-stand",
  specifications: [
    "Heavy-Duty Support with Built-in Security Lock",
    "Industrial Strength Build for Professional Use"
  ]
},
    ],
  },
  {
    name: "Glass Door Fittings",
    slug: "glass-door-fittings",
    image: catGlassDoor,
    icon: "🚪",
    specifications: [
    "Heavy-Duty 90kg to 120kg Load Capacity",
    "Universal Fit for 8mm to 12mm Toughened Glass",
    "Smooth Double-Action with 90° Stay-Open Feature",
    "Premium Rust-Proof Architectural Finish Options",
    "Ultra-Durable Mechanism Tested for 500,000 Cycles",
    "Complete Professional Combo Set with Patch & Lock"
  ],
    subCategories: [
      { name: "Floor Spring", slug: "floor-spring", 
        finishes:["Matte Black" , "PVD Gold","S.S. Satin","Rose Gold"] , 
        capacity:["90kg (Standard Doors)","120kg (Heavy Duty Doors)"] },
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
      { name: "Round D Bracket", slug: "round-d-bracket"  , sizes : ["2inchx 8mm" , "2inchx 10mm"," 2inchx 12mm",]  , finishes:["s.s", "black", "gold", "rose gold"]  
      },
      { name: "Glass Shelf", slug: "glass-shelf" , 
        specifications: ["Solid Zinc-Alloy Build for Maximum Glass Stability.",
          "Suits Multiple Thicknesses (6mm to 12mm Glass).",
          "Includes Soft Rubber Gaskets to Prevent Cracking.",
          "Modern Architectural Design with Mirror Polish.",
        ]
      },
      { name: "SS F Bracket", slug: "ss-f-bracket" },
      { name: "SS Mass Bracket", slug: "ss-mass-bracket" },
      { name: "SS Folding Bracket", slug: "ss-folding-bracket" },
      { name: "SS U Bracket", slug: "ss-u-bracket",sizes : ["2inchx 8mm" , "2inchx 10mm"," 2inchx 12mm",] , finishes:["s.s", "black", "gold", "rose gold"] },
    ],
  },
  {
    name: "Knob & Kadi Handles",
    slug: "knob-kadi-handles",
    image: catKnobHandles,
    icon: "🔘",
    subCategories: [
      { name: "Kadi Handle", slug: "kadi-handle" ,
  specifications: [
    "Classic Swinging Design for a Sophisticated Vintage Look",
    "Robust Metal Construction Built for High-Frequency Use",
    "Folds Flush Against Surface for a Sleek and Safe Profile",
    "Available in Premium Antique, PVD Gold, and Satin Finishes",
    "Heavy-Load Bearing Capacity Ideal for Chests and Shutters"
  ] },
      { name: "Knob", slug: "knob" ,
  specifications: [
    "Solid Core Construction for a Premium Weighted Feel",
    "Elegant Single-Point Fixing for a Minimalist Aesthetic",
    "Tarnish-Resistant Coating Keeps the Surface Shiny for Years",
    "Designer Options in Crystal, Brass, and Brushed Stainless Steel",
    "Ideal for Kitchen Cabinets, Drawers, and Wardrobe Doors",
    "Easy One-Screw Installation for Fast Hardware Upgrades"
  ] },
      { name: "Profile Handles", slug: "profile-handles" ,
  specifications: [
    "Sleek Integrated Design for a Seamless Handle-less Look",
    "Precision Extruded Aluminum for a Lightweight & Strong Grip",
    "Anodized Scratch-Resistant Finish that Never Fades",
    "Perfect for Modern Kitchens and Minimalist Wardrobe Units"
  ] },
    ],
  },
  {
    name: "S.S Cabinet Handles",
    slug: "ss-cabinet-handles",
    image: catCabinetHandles,
    icon: "🗄️",
    finishes: ["Satin","Chrome","Matte Black"],
    sizes: ["3.7 inch","5 inch","6.3 inch", "7.5 inch","8.8 inch" ],

  specifications: [
    "High-Grade Stainless Steel for 100% Rust-Proof Durability",
    "Available in All Standard C-C Sizes (96mm to 300mm+)",
    "Ergonomic Grip Profiles for Smooth Everyday Operation",
    "Premium Finishes: Satin, Chrome, & Fingerprint-Resistant Matte",
    "Heavy-Duty Solid/Hollow Build for Long-Lasting Furniture Support",
    "Modern Architectural Designs to Upgrade Any Interior Concept"
  ],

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
  sizes: ["10 inch", "12 inch", "15 inch", "18 inch", "24 inch"],
  image: catDoorHandles,
  icon: "🚪",
  specifications: [
    "Premium Grade Stainless Steel for Lifetime Durability",
    "Elegant Architectural Designs with Superior Grip",
    "Luxury Finish Options: Full Matt, Gold, & Rose Gold",
    "Standard Mounting Holes for Easy Retrofit Installation",
    "Scratch-Resistant Coating for a High-End Look",
    "Available in Multiple Sizes to Fit Any Door Scale"
  ],
  subCategories: [
    {
      name: "Decorative Handle",
      slug: "decorative-handle",
      finishes: ["Full Matt", "Antique Gold", "Rose Gold", "Gold", "Black"],
      sizes: ["10 inch", "12 inch", "15 inch", "18 inch", "24 inch"],
    },
    {
      name: "Double D",
      slug: "double-d",
      finishes: ["Full Matt", "Antique Gold", "Rose Gold", "Gold", "Black"],
      sizes: ["10 inch", "12 inch", "15 inch", "18 inch", "24 inch"],
    },
    {
      name: "H.D Type S.S Handle",
      slug: "h.d-type-s.s-handle",
      finishes: ["Full Matt", "Antique Gold", "Rose Gold", "Gold", "Black"],
    },
    {
      name: "Rectangle Type Handle",
      slug: "rectangle-type-handle",
      finishes: ["Full Matt", "Antique Gold", "Rose Gold", "Gold", "Black"],
    },
    {
      name: "Round Decorative Handle",
      slug: "round-decorative-handle",
      finishes: ["Full Matt", "Antique Gold", "Rose Gold", "Gold", "Black"],
    },
    {
      name: "Square SS Type Handle",
      slug: "square-ss-type-handle",
      finishes: ["Full Matt", "Antique Gold", "Rose Gold", "Gold", "Black"],
    },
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