import medicineImg from "@/assets/cat-medicine.jpg";
import householdImg from "@/assets/cat-household.jpg";
import cosmeticImg from "@/assets/cat-cosmetic.jpg";
import foodImg from "@/assets/cat-food.jpg";

export type Category = "Medicine" | "Household Chemical" | "Cosmetic" | "Food Additive";
export type Hazard = "Low" | "Moderate" | "High";

export type Product = {
  id: string;
  name: string;
  category: Category;
  image: string;
  chemicals: string[];
  purpose: string;
  safeUse: string[];
  limitLabel: string;
  /** amount of the active chemical per single unit of use, in mg */
  unitMg: number;
  unitName: string;
  /** recommended maximum per day, in mg */
  dailyLimitMg: number;
  hazard: Hazard;
  /** 1 (benign) - 5 (severe) */
  toxicity: number;
  ecoImpact: number;
  costPerMonth: string;
  precautions: string[];
  alternative: {
    name: string;
    how: string;
    toxicity: number;
    ecoImpact: number;
    costPerMonth: string;
  };
};

export const categoryImage: Record<Category, string> = {
  Medicine: medicineImg,
  "Household Chemical": householdImg,
  Cosmetic: cosmeticImg,
  "Food Additive": foodImg,
};

export const products: Product[] = [
  {
    id: "paracetamol",
    name: "Paracetamol 500mg Tablets",
    category: "Medicine",
    image: medicineImg,
    chemicals: ["Paracetamol (Acetaminophen)"],
    purpose: "Relieves mild to moderate pain and reduces fever.",
    safeUse: [
      "Take with water, ideally after food.",
      "Leave at least 4 hours between doses.",
      "Avoid alcohol on dosing days — it multiplies liver load.",
    ],
    limitLabel: "Max 4,000 mg per day for a healthy adult (3,000 mg if liver-stressed)",
    unitMg: 500,
    unitName: "tablet (500 mg)",
    dailyLimitMg: 4000,
    hazard: "Moderate",
    toxicity: 3,
    ecoImpact: 2,
    costPerMonth: "₹40",
    precautions: [
      "Never combine with other paracetamol-containing cold medicines.",
      "Overdose damages the liver silently — symptoms appear late.",
      "Not for continuous use beyond 3 days without medical advice.",
    ],
    alternative: {
      name: "Rest, hydration & cold compress",
      how: "For low-grade fever and mild aches, physical cooling and fluids resolve most cases without any chemical load.",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹0",
    },
  },
  {
    id: "bleach",
    name: "Chlorine Bleach Floor Cleaner",
    category: "Household Chemical",
    image: householdImg,
    chemicals: ["Sodium Hypochlorite 3.5%", "Sodium Hydroxide"],
    purpose: "Disinfects floors and hard surfaces, removes stains and mould.",
    safeUse: [
      "Dilute 1 capful (10 ml) in 1 litre of water.",
      "Ventilate the room; open a window while cleaning.",
      "Wear gloves; rinse surfaces that touch food.",
    ],
    limitLabel: "Safe working concentration ≤ 0.1%; max ~50 ml concentrate per day indoors",
    unitMg: 10000,
    unitName: "capful (10 ml)",
    dailyLimitMg: 50000,
    hazard: "High",
    toxicity: 5,
    ecoImpact: 4,
    costPerMonth: "₹180",
    precautions: [
      "NEVER mix with ammonia, vinegar or acid cleaners — releases toxic chlorine gas.",
      "Causes chemical burns on skin and permanent eye damage.",
      "Store locked away from children and food.",
    ],
    alternative: {
      name: "White vinegar + baking soda",
      how: "Baking soda scrub for grime, 1:1 vinegar-water spray for shine. Non-corrosive and fully biodegradable (do not mix with bleach).",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹60",
    },
  },
  {
    id: "handwash",
    name: "Antibacterial Hand Wash",
    category: "Household Chemical",
    image: householdImg,
    chemicals: ["Triclosan", "Sodium Laureth Sulfate", "Synthetic Fragrance"],
    purpose: "Removes dirt and reduces surface bacteria on hands.",
    safeUse: [
      "One pump is enough — lather 20 seconds and rinse.",
      "Prefer plain soap for routine washing at home.",
    ],
    limitLabel: "Triclosan ≤ 0.3% in formulation; routine daily use should stay under 10 washes",
    unitMg: 15,
    unitName: "pump",
    dailyLimitMg: 150,
    hazard: "Moderate",
    toxicity: 3,
    ecoImpact: 4,
    costPerMonth: "₹150",
    precautions: [
      "Overuse contributes to antibacterial resistance.",
      "Triclosan persists in waterways and harms aquatic life.",
      "Can dry and crack skin with frequent use.",
    ],
    alternative: {
      name: "Plain glycerin soap bar",
      how: "Mechanical washing with plain soap removes germs just as effectively without biocide residue or plastic packaging.",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹50",
    },
  },
  {
    id: "sunscreen",
    name: "Chemical Sunscreen SPF 50",
    category: "Cosmetic",
    image: cosmeticImg,
    chemicals: ["Oxybenzone", "Octinoxate", "Avobenzone"],
    purpose: "Absorbs UV radiation to prevent sunburn and photo-ageing.",
    safeUse: [
      "Apply 2 mg per cm² of skin — roughly 2 finger lengths for the face.",
      "Reapply every 2 hours in direct sun.",
      "Patch-test before first full use.",
    ],
    limitLabel: "Oxybenzone ≤ 6% of formulation; 3–4 applications per day",
    unitMg: 2000,
    unitName: "application (2 g)",
    dailyLimitMg: 8000,
    hazard: "Moderate",
    toxicity: 2,
    ecoImpact: 4,
    costPerMonth: "₹450",
    precautions: [
      "Oxybenzone can trigger contact allergy and hormone disruption concerns.",
      "Rinses off into water bodies and bleaches coral reefs.",
      "Keep away from eyes and broken skin.",
    ],
    alternative: {
      name: "Mineral zinc oxide sunscreen",
      how: "Non-nano zinc oxide sits on the skin and reflects UV. Reef-safe, low-allergy and suitable for children.",
      toxicity: 1,
      ecoImpact: 2,
      costPerMonth: "₹520",
    },
  },
  {
    id: "msg",
    name: "Monosodium Glutamate (MSG)",
    category: "Food Additive",
    image: foodImg,
    chemicals: ["Monosodium Glutamate (E621)"],
    purpose: "Flavour enhancer that adds savoury (umami) depth to cooked food.",
    safeUse: [
      "Use about 0.5 g per serving — a small pinch.",
      "Reduce added salt when using MSG; both add sodium.",
    ],
    limitLabel: "Acceptable intake ~30 mg per kg body weight/day (≈1,800 mg for a 60 kg adult)",
    unitMg: 500,
    unitName: "pinch (0.5 g)",
    dailyLimitMg: 1800,
    hazard: "Low",
    toxicity: 2,
    ecoImpact: 2,
    costPerMonth: "₹70",
    precautions: [
      "Sensitive individuals may report headache or flushing.",
      "Adds to total daily sodium — watch if hypertensive.",
    ],
    alternative: {
      name: "Dried mushroom & tomato powder",
      how: "Naturally glutamate-rich foods deliver the same umami with fibre and micronutrients, and no added sodium.",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹90",
    },
  },
  {
    id: "sodium-benzoate",
    name: "Sodium Benzoate Preservative",
    category: "Food Additive",
    image: foodImg,
    chemicals: ["Sodium Benzoate (E211)"],
    purpose: "Prevents mould and yeast growth in acidic foods and soft drinks.",
    safeUse: [
      "Permitted only up to 0.1% in food by weight.",
      "Avoid combining with vitamin C drinks stored warm.",
    ],
    limitLabel: "Acceptable intake 5 mg per kg body weight/day (≈300 mg for a 60 kg adult)",
    unitMg: 25,
    unitName: "glass of soft drink",
    dailyLimitMg: 300,
    hazard: "Moderate",
    toxicity: 3,
    ecoImpact: 2,
    costPerMonth: "₹0",
    precautions: [
      "With ascorbic acid it can form trace benzene in warm storage.",
      "Linked to hyperactivity in children when paired with synthetic colours.",
    ],
    alternative: {
      name: "Fresh juice, refrigerated",
      how: "Cold storage plus natural lemon acidity preserves drinks for 2–3 days with zero preservative load.",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹200",
    },
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen 400mg Tablets",
    category: "Medicine",
    image: medicineImg,
    chemicals: ["Ibuprofen"],
    purpose: "Anti-inflammatory painkiller for injury, cramps and dental pain.",
    safeUse: [
      "Always take after food to protect the stomach lining.",
      "Use the lowest dose for the shortest time.",
    ],
    limitLabel: "Max 1,200 mg per day over the counter (adult)",
    unitMg: 400,
    unitName: "tablet (400 mg)",
    dailyLimitMg: 1200,
    hazard: "Moderate",
    toxicity: 3,
    ecoImpact: 2,
    costPerMonth: "₹60",
    precautions: [
      "Avoid with ulcers, asthma, kidney disease or in pregnancy.",
      "Do not combine with other NSAIDs like aspirin or diclofenac.",
    ],
    alternative: {
      name: "Cold/heat therapy & stretching",
      how: "For muscular pain, alternating compress and gentle mobility work reduces inflammation without gastric risk.",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹0",
    },
  },
  {
    id: "air-freshener",
    name: "Aerosol Air Freshener",
    category: "Household Chemical",
    image: householdImg,
    chemicals: ["Phthalates (DEP)", "Limonene", "LPG Propellant"],
    purpose: "Masks odour in rooms, bathrooms and vehicles.",
    safeUse: [
      "Spray 1–2 short bursts in a ventilated room.",
      "Never spray towards a flame or in a closed car.",
    ],
    limitLabel: "Max ~6 short sprays per day indoors; keep rooms ventilated",
    unitMg: 1,
    unitName: "spray burst",
    dailyLimitMg: 6,
    hazard: "Moderate",
    toxicity: 3,
    ecoImpact: 4,
    costPerMonth: "₹220",
    precautions: [
      "Flammable under pressure — do not puncture or heat the can.",
      "Phthalates are studied endocrine disruptors.",
      "Aggravates asthma in enclosed rooms.",
    ],
    alternative: {
      name: "Ventilation + citrus peel simmer",
      how: "Opening windows plus a bowl of citrus peel and clove removes odour at the source instead of masking it.",
      toxicity: 1,
      ecoImpact: 1,
      costPerMonth: "₹20",
    },
  },
];

export const hazardTone: Record<Hazard, string> = {
  Low: "bg-safe/15 text-safe border-safe/30",
  Moderate: "bg-caution/15 text-caution border-caution/30",
  High: "bg-danger/15 text-danger border-danger/30",
};

export function findProduct(id: string) {
  return products.find((p) => p.id === id);
}
