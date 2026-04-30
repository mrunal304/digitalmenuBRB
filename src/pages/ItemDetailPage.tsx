import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { LuHouse, LuLayoutGrid, LuInfo } from 'react-icons/lu';
import type { Category, Dish } from '../data/menuData';
import { categories } from '../data/menuData';

const CHARCOAL = '#1A1710';
const CREAM = '#FAF8F4';
const WHITE = '#FFFFFF';
const RED = '#8B2020';
const MUTED = '#6B6350';
const BORDER = '#E0DDD6';
const LINE = '#E0DDD6';
const VEG = '#2E7D32';

const HEAD_FONT = "'Playfair Display', Georgia, serif";
const BODY_FONT = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

// ── Real food photography (hardcoded Unsplash URLs) ──
const HERO_BY_CATEGORY: Record<string, string> = {
  'Bomb Rolls':
    'https://images.unsplash.com/photo-1633237308525-cd587cf71926?w=900&q=80&auto=format&fit=crop',
  'Bomb Bowls':
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=80&auto=format&fit=crop',
  'Bomb Panini':
    'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=900&q=80&auto=format&fit=crop',
  'Bomb Salads':
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80&auto=format&fit=crop',
  'Bomb Nachos':
    'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=900&q=80&auto=format&fit=crop',
  'Loaded Fries':
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=80&auto=format&fit=crop',
  Quesadillas:
    'https://images.unsplash.com/photo-1628824851008-0bbf52da9c3a?w=900&q=80&auto=format&fit=crop',
  'Build Your Own Bowl':
    'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=900&q=80&auto=format&fit=crop',
};

const FALLBACK_HERO =
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80&auto=format&fit=crop';

const CARD_BY_CATEGORY: Record<string, string> = {
  'Bomb Rolls':
    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80&auto=format&fit=crop',
  'Bomb Bowls':
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80&auto=format&fit=crop',
  'Bomb Panini':
    'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&q=80&auto=format&fit=crop',
  'Bomb Salads':
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80&auto=format&fit=crop',
  'Bomb Nachos':
    'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&q=80&auto=format&fit=crop',
  'Loaded Fries':
    'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80&auto=format&fit=crop',
  Quesadillas:
    'https://images.unsplash.com/photo-1618040996337-11d8a3aabd97?w=400&q=80&auto=format&fit=crop',
  'Build Your Own Bowl':
    'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=400&q=80&auto=format&fit=crop',
};

// ── Flavour descriptors per category ──
const FLAVOUR_BY_CATEGORY: Record<string, string> = {
  'Bomb Rolls': 'Charcoal-grilled · Bold spice · House sauce',
  'Bomb Bowls': 'Slow-cooked · Layered flavours · Hearty base',
  'Bomb Panini': 'Pressed golden · Melted cheese · Stone-baked',
  'Bomb Salads': 'Cold-tossed · Fresh herbs · House dressing',
  'Bomb Nachos': 'Fire-baked · Triple-layered · Loaded toppings',
  'Loaded Fries': 'Twice-cooked · Crispy edges · Signature toppings',
  Quesadillas: 'Skillet-toasted · Melted three-cheese · Smoky finish',
  'Build Your Own Bowl': 'Crafted to order · Fresh base · Your way',
};

// ── Ingredient profiles per category ──
type Ingredient = { name: string; qty: string };

const INGREDIENTS_BY_CATEGORY: Record<string, Ingredient[]> = {
  'Bomb Rolls': [
    { name: 'Hand-rolled Paratha', qty: 'Stone-griddled' },
    { name: 'Marinated Filling', qty: '120g · 12 hr soak' },
    { name: 'Bomb Masala', qty: '2 tsp · house blend' },
    { name: 'Charcoal Smoke', qty: 'Signature finish' },
    { name: 'Mint Chutney', qty: '20ml · daily-made' },
    { name: 'Pickled Onions', qty: 'House-cured' },
  ],
  'Bomb Bowls': [
    { name: 'Wholegrain Base', qty: '180g · steamed' },
    { name: 'Slow-Cooked Protein', qty: '110g · 4 hr braise' },
    { name: 'Charred Vegetables', qty: 'Fire-roasted' },
    { name: 'Signature Drizzle', qty: '25ml · house sauce' },
    { name: 'Toasted Seeds', qty: 'Crunch finish' },
    { name: 'Fresh Microgreens', qty: 'Garden-picked' },
  ],
  'Bomb Panini': [
    { name: 'Sourdough Loaf', qty: '24 hr fermented' },
    { name: 'Tikka Filling', qty: '110g · clay-oven' },
    { name: 'Three-Cheese Blend', qty: '40g · stretchy melt' },
    { name: 'Garlic Butter', qty: '1 tbsp · house-churned' },
    { name: 'Crisp Greens', qty: 'Fresh-tossed' },
    { name: 'House Sauce', qty: '20ml · daily-made' },
  ],
  'Bomb Salads': [
    { name: 'Tender Greens', qty: 'Garden-fresh' },
    { name: 'Crunchy Veggies', qty: '100g · cold-tossed' },
    { name: 'House Dressing', qty: '25ml · made fresh' },
    { name: 'Toasted Seeds', qty: 'Signature crunch' },
    { name: 'Citrus Zest', qty: 'Hand-grated' },
    { name: 'Sea Salt Flakes', qty: 'Finishing pinch' },
  ],
  'Bomb Nachos': [
    { name: 'Triple-Layered Chips', qty: 'House-fried' },
    { name: 'Three-Cheese Melt', qty: '60g · oven-baked' },
    { name: 'Tomato Salsa', qty: '40ml · house-made' },
    { name: 'Pickled Jalapeños', qty: 'Slow-cured' },
    { name: 'Sour Cream', qty: '25ml · whipped' },
    { name: 'Fresh Coriander', qty: 'Hand-chopped' },
  ],
  'Loaded Fries': [
    { name: 'Twice-Cooked Fries', qty: '180g · crisp edges' },
    { name: 'Cheese Sauce', qty: '50ml · slow-melted' },
    { name: 'Signature Toppings', qty: 'Layered to order' },
    { name: 'House Spice Mix', qty: '1 tsp · custom blend' },
    { name: 'Spring Onion', qty: 'Fresh-snipped' },
    { name: 'Drizzle Sauce', qty: '20ml · daily-made' },
  ],
  Quesadillas: [
    { name: 'Tortilla Wrap', qty: 'Skillet-toasted' },
    { name: 'Three-Cheese Blend', qty: '70g · stretchy melt' },
    { name: 'Spiced Filling', qty: '110g · slow-cooked' },
    { name: 'Roasted Peppers', qty: 'Fire-charred' },
    { name: 'House Salsa', qty: '30ml · daily-made' },
    { name: 'Fresh Coriander', qty: 'Hand-chopped' },
  ],
  'Build Your Own Bowl': [
    { name: 'Choice of Base', qty: 'Steamed to order' },
    { name: 'Choice of Protein', qty: '120g · house-prepped' },
    { name: 'Fresh Vegetables', qty: 'Cut daily' },
    { name: 'Signature Sauce', qty: '25ml · house-made' },
    { name: 'Crunchy Toppings', qty: 'Layered fresh' },
    { name: 'Garnish', qty: 'Chef finish' },
  ],
};

// ── Process steps per category ──
type Step = { title: string; body: string };

const PROCESS_BY_CATEGORY: Record<string, Step[]> = {
  'Bomb Rolls': [
    {
      title: 'Marination',
      body: 'Protein soaked overnight in our signature angara spice blend.',
    },
    {
      title: 'Charcoal Finish',
      body: 'Smoked on live charcoal for four minutes to lock in that signature char.',
    },
    {
      title: 'House Wrap',
      body: 'Layered with mint chutney and rolled in a stone-griddled paratha — fresh to order.',
    },
  ],
  'Bomb Bowls': [
    {
      title: 'Slow Braise',
      body: 'Protein and aromatics simmered low and slow for four hours, building deep flavour.',
    },
    {
      title: 'Fire Char',
      body: 'Vegetables fire-roasted until lightly charred for that smoky edge.',
    },
    {
      title: 'Layered to Order',
      body: 'Built fresh on a wholegrain base, finished with our signature drizzle and seeds.',
    },
  ],
  'Bomb Panini': [
    {
      title: 'House Sourdough',
      body: 'Loaves cold-fermented for 24 hours for a tender crumb and crisp crust.',
    },
    {
      title: 'Press & Toast',
      body: 'Pressed on a stone grill until the cheese stretches and the crust turns gold.',
    },
    {
      title: 'Sauce & Serve',
      body: 'Finished with house garlic butter and our daily-made signature sauce.',
    },
  ],
  'Bomb Salads': [
    {
      title: 'Picked Fresh',
      body: 'Greens and herbs cut the morning of service — never the night before.',
    },
    {
      title: 'Cold-Tossed',
      body: 'Hand-tossed with our house dressing right when you order, never sat in the bowl.',
    },
    {
      title: 'Crunch Finish',
      body: 'Topped with toasted seeds, citrus zest and a pinch of sea salt flakes.',
    },
  ],
  'Bomb Nachos': [
    {
      title: 'Triple Layer',
      body: 'Three layers of house-fried chips so every bite gets a topping.',
    },
    {
      title: 'Oven Bake',
      body: 'Loaded with a three-cheese blend and baked until bubbling and golden.',
    },
    {
      title: 'Cold Finish',
      body: 'Topped fresh with salsa, sour cream and pickled jalapeños just before serving.',
    },
  ],
  'Loaded Fries': [
    {
      title: 'Twice-Cooked',
      body: 'Cut, blanched and fried again — crisp edges, fluffy inside, every time.',
    },
    {
      title: 'Cheese Pour',
      body: 'Slow-melted cheese sauce poured over hot, with our house spice mix.',
    },
    {
      title: 'Top & Serve',
      body: 'Finished with signature toppings and a drizzle of our daily-made sauce.',
    },
  ],
  Quesadillas: [
    {
      title: 'Skillet Toast',
      body: 'Tortilla toasted on a hot skillet until lightly crisped on both sides.',
    },
    {
      title: 'Cheese Melt',
      body: 'Loaded with a three-cheese blend and our spiced filling, then folded and pressed.',
    },
    {
      title: 'Slice & Serve',
      body: 'Sliced into wedges, plated with house salsa and fresh coriander.',
    },
  ],
  'Build Your Own Bowl': [
    {
      title: 'You Choose',
      body: 'Pick your base, protein, vegetables, sauce and toppings — your bowl, your way.',
    },
    {
      title: 'Built Fresh',
      body: 'Each component prepped to order, layered as you watch.',
    },
    {
      title: 'Chef Finish',
      body: 'Topped with garnish, a drizzle of your chosen sauce and a final crunch.',
    },
  ],
};

const DEFAULT_INGREDIENTS = INGREDIENTS_BY_CATEGORY['Bomb Bowls'];
const DEFAULT_PROCESS = PROCESS_BY_CATEGORY['Bomb Bowls'];

// ── Veg / Non-Veg classification ──
function classify(name: string): 'veg' | 'nonveg' {
  const n = name.toLowerCase();
  if (/chicken|mutton|egg|fish|prawn|lamb|beef|bbq/.test(n)) return 'nonveg';
  return 'veg';
}

type Variant = { id: number; name: string; price: number; type: 'veg' | 'nonveg' };

// Standard Paneer / Potato / Chicken variant set per category (price deltas vs base price)
const DEFAULT_VARIANTS_BY_CATEGORY: Record<string, Array<{ name: string; delta: number; type: 'veg' | 'nonveg' }>> = {
  'Bomb Rolls': [
    { name: 'Paneer', delta: 0, type: 'veg' },
    { name: 'Potato', delta: -20, type: 'veg' },
    { name: 'Chicken', delta: 20, type: 'nonveg' },
  ],
  'Bomb Bowls': [
    { name: 'Paneer', delta: 0, type: 'veg' },
    { name: 'Veg', delta: -20, type: 'veg' },
    { name: 'Chicken', delta: 30, type: 'nonveg' },
  ],
  'Bomb Panini': [
    { name: 'Paneer', delta: 0, type: 'veg' },
    { name: 'Aloo', delta: -20, type: 'veg' },
    { name: 'Chicken', delta: 20, type: 'nonveg' },
  ],
  'Bomb Salads': [
    { name: 'Veg', delta: 0, type: 'veg' },
    { name: 'Paneer', delta: 30, type: 'veg' },
    { name: 'Chicken', delta: 50, type: 'nonveg' },
  ],
  'Bomb Nachos': [
    { name: 'Veg', delta: 0, type: 'veg' },
    { name: 'Paneer', delta: 30, type: 'veg' },
    { name: 'Chicken', delta: 50, type: 'nonveg' },
  ],
  'Loaded Fries': [
    { name: 'Cheese', delta: 0, type: 'veg' },
    { name: 'Paneer', delta: 40, type: 'veg' },
    { name: 'Chicken', delta: 50, type: 'nonveg' },
  ],
  Quesadillas: [
    { name: 'Veg', delta: 0, type: 'veg' },
    { name: 'Paneer', delta: 40, type: 'veg' },
    { name: 'Chicken', delta: 50, type: 'nonveg' },
  ],
  'Build Your Own Bowl': [
    { name: 'Veg', delta: 0, type: 'veg' },
    { name: 'Paneer', delta: 40, type: 'veg' },
    { name: 'Chicken', delta: 60, type: 'nonveg' },
  ],
};

function buildVariants(item: Dish, categoryName: string): Variant[] {
  const opts = item.customise?.options ?? [];
  const proteinRegex = /chicken|paneer|aloo|potato|tofu|egg|mutton|fish|prawn|veg/i;
  const proteinLike = opts.filter((o) => proteinRegex.test(o.name));

  // If the dish already has protein-like variants in its customise data, use them
  if (proteinLike.length >= 2) {
    return proteinLike.map((o) => ({
      id: Number(o.id),
      name: o.name,
      price: item.price + o.price,
      type: classify(o.name),
    }));
  }

  // Otherwise use the standard Paneer/Potato/Chicken set for this category
  const defaults = DEFAULT_VARIANTS_BY_CATEGORY[categoryName];
  if (defaults) {
    return defaults.map((v, i) => ({
      id: i + 1,
      name: v.name,
      price: item.price + v.delta,
      type: v.type,
    }));
  }

  // Final fallback
  const dishType = classify(item.name);
  return [
    {
      id: 1,
      name: dishType === 'veg' ? 'Veg' : 'Non-Veg',
      price: item.price,
      type: dishType,
    },
  ];
}

// ── Pair It With: flavor-based matching across categories ──
// Order matters: multi-word terms must come before their substrings.
const FLAVOR_KEYS = [
  'peri peri',
  'chilli garlic',
  'paneer tikka',
  'achari tikka',
  'pahadi tikka',
  'malai tikka',
  'bbq chicken',
  'mexican loaded',
  'tikka',
  'achari',
  'pahadi',
  'malai',
  'chipotle',
  'chatpata',
  'angara',
  'haryali',
  'makhmali',
  'makhni',
  'mexican',
  'bbq',
  'paneer',
  'falafel',
  'classic',
];

function extractFlavor(name: string): string | null {
  const lower = name.toLowerCase();
  for (const key of FLAVOR_KEYS) {
    if (lower.includes(key)) return key;
  }
  return null;
}

type Pair = { dish: Dish; category: Category };

function findInCategory(catName: string, predicate: (d: Dish) => boolean): Pair | null {
  const cat = categories.find((c) => c.name === catName);
  if (!cat) return null;
  const dish = cat.dishes.find(predicate);
  return dish ? { dish, category: cat } : null;
}

function buildPairings(item: Dish, currentCategory: string): Pair[] {
  const flavor = extractFlavor(item.name);
  const result: Pair[] = [];
  const seenIds = new Set<string>([String(item.id)]);
  const seenCats = new Set<string>([currentCategory]);

  const push = (p: Pair | null) => {
    if (!p) return;
    if (seenIds.has(String(p.dish.id))) return;
    result.push(p);
    seenIds.add(String(p.dish.id));
    seenCats.add(p.category.name);
  };

  // 1. Same-flavor match across other categories (one per category)
  if (flavor) {
    for (const cat of categories) {
      if (result.length >= 3) break;
      if (seenCats.has(cat.name)) continue;
      const match = cat.dishes.find((d) => d.name.toLowerCase().includes(flavor));
      if (match) push({ dish: match, category: cat });
    }
  }

  // 2. Complementary categories — pad with one dish each, in priority order
  const FALLBACK_ORDER = [
    'Loaded Fries',
    'Bomb Salads',
    'Bomb Nachos',
    'Quesadillas',
    'Bomb Bowls',
    'Bomb Panini',
    'Bomb Rolls',
    'Build Your Own Bowl',
  ];

  for (const catName of FALLBACK_ORDER) {
    if (result.length >= 3) break;
    if (seenCats.has(catName)) continue;
    // Prefer a same-flavor dish in this category if any; else pick the first
    push(
      findInCategory(catName, (d) =>
        flavor ? d.name.toLowerCase().includes(flavor) : true
      ) ?? findInCategory(catName, () => true)
    );
  }

  return result.slice(0, 3);
}

interface Props {
  item: Dish;
  category: Category;
  onBack: () => void;
  onHome?: () => void;
  onSelectDish?: (dish: Dish, category: Category) => void;
}

export default function ItemDetailPage({
  item,
  category,
  onBack,
  onHome,
  onSelectDish,
}: Props) {
  const variants = useMemo(() => buildVariants(item, category.name), [item, category.name]);
  const [selectedVariant, setSelectedVariant] = useState<number>(variants[0].id);

  useEffect(() => {
    setSelectedVariant(variants[0].id);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [item.id, variants]);

  const heroSrc = HERO_BY_CATEGORY[category.name] ?? FALLBACK_HERO;
  const flavour = FLAVOUR_BY_CATEGORY[category.name] ?? 'Crafted with care · Made fresh · Served hot';
  const ingredients = INGREDIENTS_BY_CATEGORY[category.name] ?? DEFAULT_INGREDIENTS;
  const process = PROCESS_BY_CATEGORY[category.name] ?? DEFAULT_PROCESS;
  const pairings = useMemo(() => buildPairings(item, category.name), [item, category.name]);

  const current = variants.find((v) => v.id === selectedVariant) ?? variants[0];
  const badgeText = item.special ? 'BESTSELLER' : item.hot ? '🔥 HOT FAVOURITE' : null;

  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.45, ease: 'easeOut' as const },
  };

  return (
    <div
      style={{
        background: CREAM,
        minHeight: '100dvh',
        maxWidth: 430,
        margin: '0 auto',
        position: 'relative',
        fontFamily: BODY_FONT,
        color: CHARCOAL,
        paddingBottom: 132,
      }}
    >
      {/* ── 1. HERO ── */}
      <section style={{ position: 'relative', width: '100%', height: '45vh', minHeight: 320, overflow: 'hidden' }}>
        <motion.img
          key={item.id}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          src={heroSrc}
          alt={item.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* dark gradient bottom overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0) 35%, rgba(26,26,26,0.55) 75%, rgba(26,26,26,0.92) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Back arrow */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          aria-label="Back"
          style={{
            position: 'absolute',
            top: 18,
            left: 18,
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)',
            color: WHITE,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <FiArrowLeft size={20} />
        </motion.button>

        {/* Badge */}
        {badgeText && (
          <span
            style={{
              position: 'absolute',
              top: 22,
              right: 18,
              background: RED,
              color: WHITE,
              fontFamily: BODY_FONT,
              fontWeight: 600,
              fontSize: 10,
              letterSpacing: 1.2,
              padding: '7px 12px',
              borderRadius: 999,
              textTransform: 'uppercase',
              boxShadow: '0 4px 14px rgba(192,57,43,0.4)',
            }}
          >
            {badgeText}
          </span>
        )}

        {/* Item name + flavour */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            right: 22,
            bottom: 22,
            color: WHITE,
          }}
        >
          <h1
            style={{
              fontFamily: HEAD_FONT,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.1,
              margin: 0,
              letterSpacing: -0.5,
            }}
          >
            {item.name}
          </h1>
          <p
            style={{
              margin: '8px 0 0',
              fontSize: 12,
              letterSpacing: 0.4,
              color: 'rgba(245,240,232,0.78)',
              fontWeight: 400,
            }}
          >
            {flavour}
          </p>
        </div>
      </section>

      {/* ── 2. PRICING + VARIANT SELECTOR ── */}
      <motion.section {...fadeUp} style={{ padding: '20px 20px 0' }}>
        <div
          style={{
            background: WHITE,
            borderRadius: 16,
            padding: 18,
            border: `1px solid ${LINE}`,
            boxShadow: '0 6px 22px rgba(26,26,26,0.05)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <span style={{ fontSize: 11, letterSpacing: 1.6, color: MUTED, textTransform: 'uppercase' }}>
              {category.name}
            </span>
            <span
              style={{
                fontFamily: HEAD_FONT,
                fontWeight: 700,
                fontSize: 26,
                color: CHARCOAL,
              }}
            >
              ₹{current.price}
            </span>
          </div>

          {/* Segmented variant selector */}
          {variants.length > 1 ? (
            <div
              style={{
                display: 'flex',
                background: CREAM,
                padding: 4,
                borderRadius: 999,
                border: `1px solid ${LINE}`,
                gap: 4,
              }}
            >
              {variants.map((v) => {
                const active = v.id === selectedVariant;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    style={{
                      flex: 1,
                      padding: '10px 8px',
                      borderRadius: 999,
                      border: 'none',
                      background: active ? CHARCOAL : 'transparent',
                      color: active ? CREAM : CHARCOAL,
                      fontFamily: BODY_FONT,
                      fontWeight: active ? 600 : 500,
                      fontSize: 12,
                      letterSpacing: 0.3,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 7,
                      transition: 'background 0.18s ease, color 0.18s ease',
                    }}
                  >
                    <VegDot type={v.type} muted={!active} />
                    <span>{v.name}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                background: CREAM,
                borderRadius: 999,
                border: `1px solid ${LINE}`,
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              <VegDot type={current.type} />
              <span>{current.name}</span>
            </div>
          )}

          {item.desc && (
            <p
              style={{
                marginTop: 14,
                marginBottom: 0,
                fontSize: 13,
                lineHeight: 1.55,
                color: MUTED,
                fontWeight: 400,
              }}
            >
              {item.desc}
            </p>
          )}
        </div>
      </motion.section>

      {/* ── 3. WHAT GOES INTO IT ── */}
      <motion.section {...fadeUp} style={{ padding: '24px 20px 0' }}>
        <SectionHeading title="What Goes Into It" />
        <div
          style={{
            background: CREAM,
            border: `1px solid ${LINE}`,
            borderRadius: 16,
            padding: 16,
            marginTop: 14,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          {ingredients.map((ing, i) => (
            <div
              key={i}
              style={{
                background: WHITE,
                border: `1px solid ${LINE}`,
                borderRadius: 12,
                padding: '8px 12px',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 600, color: CHARCOAL }}>{ing.name}</span>
              <span style={{ fontSize: 10, color: MUTED, letterSpacing: 0.2 }}>{ing.qty}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── 4. THE CRAFT ── */}
      <motion.section {...fadeUp} style={{ padding: '28px 20px 0' }}>
        <SectionHeading title="The Craft" />
        <div style={{ marginTop: 18, position: 'relative', paddingLeft: 8 }}>
          {process.map((step, idx) => {
            const isLast = idx === process.length - 1;
            return (
              <div key={idx} style={{ display: 'flex', gap: 16, position: 'relative' }}>
                {/* Marker + connector */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    flexShrink: 0,
                    width: 18,
                  }}
                >
                  <div
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      background: RED,
                      marginTop: 6,
                      boxShadow: `0 0 0 4px ${CREAM}`,
                    }}
                  />
                  {!isLast && (
                    <div
                      style={{
                        flex: 1,
                        width: 1.5,
                        background: RED,
                        opacity: 0.35,
                        marginTop: 4,
                        marginBottom: 4,
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingBottom: isLast ? 0 : 22, flex: 1 }}>
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: HEAD_FONT,
                      fontWeight: 700,
                      fontSize: 16,
                      color: CHARCOAL,
                      letterSpacing: -0.2,
                    }}
                  >
                    {step.title}
                  </h4>
                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: 12.5,
                      lineHeight: 1.55,
                      color: MUTED,
                    }}
                  >
                    {step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* ── 5. PAIRS PERFECTLY WITH ── */}
      {pairings.length > 0 && (
        <motion.section {...fadeUp} style={{ padding: '28px 0 0 20px' }}>
          <div style={{ paddingRight: 20 }}>
            <SectionHeading title="Pairs Perfectly With" />
          </div>
          <div
            style={{
              marginTop: 14,
              display: 'flex',
              gap: 12,
              overflowX: 'auto',
              paddingRight: 20,
              paddingBottom: 6,
              scrollbarWidth: 'none',
            }}
          >
            {pairings.map(({ dish, category: pairCategory }) => {
              const cardImg = CARD_BY_CATEGORY[pairCategory.name] ?? FALLBACK_HERO;
              return (
                <button
                  key={dish.id}
                  onClick={() => onSelectDish?.(dish, pairCategory)}
                  style={{
                    width: 168,
                    flexShrink: 0,
                    border: `1px solid ${LINE}`,
                    borderRadius: 14,
                    background: WHITE,
                    overflow: 'hidden',
                    textAlign: 'left',
                    padding: 0,
                    cursor: 'pointer',
                    fontFamily: BODY_FONT,
                    boxShadow: '0 6px 18px rgba(26,26,26,0.06)',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: 110,
                      background: `url(${cardImg}) center/cover no-repeat`,
                    }}
                  />
                  <div style={{ padding: '10px 12px 12px' }}>
                    <div
                      style={{
                        fontSize: 9.5,
                        letterSpacing: 1,
                        color: MUTED,
                        textTransform: 'uppercase',
                        fontWeight: 600,
                      }}
                    >
                      {pairCategory.name}
                    </div>
                    <div
                      style={{
                        marginTop: 3,
                        fontFamily: HEAD_FONT,
                        fontWeight: 600,
                        fontSize: 14,
                        color: CHARCOAL,
                        lineHeight: 1.2,
                        minHeight: 34,
                      }}
                    >
                      {dish.name}
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        color: CHARCOAL,
                      }}
                    >
                      ₹{dish.price}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* ── 6. WHY THIS ONE ── */}
      <motion.section {...fadeUp} style={{ padding: '28px 20px 32px' }}>
        <SectionHeading title="Why This One" />
        <div style={{ marginTop: 14 }}>
          {[
            { h: 'Made to order', s: 'Never pre-made. Built fresh the moment you order.' },
            { h: 'Real ingredients', s: 'No preservatives, no artificial flavours. Ever.' },
            { h: 'Customer favourite', s: 'One of our most reordered dishes — and we know why.' },
          ].map((row, i, arr) => (
            <div
              key={i}
              style={{
                padding: '14px 0',
                borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${LINE}`,
              }}
            >
              <div
                style={{
                  fontFamily: HEAD_FONT,
                  fontWeight: 600,
                  fontSize: 15,
                  color: CHARCOAL,
                  letterSpacing: -0.2,
                }}
              >
                {row.h}
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontSize: 12.5,
                  color: MUTED,
                  lineHeight: 1.5,
                }}
              >
                {row.s}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── 7. STICKY COUNTER BAR + 8. BOTTOM NAV ── */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 430,
          zIndex: 50,
        }}
      >
        {/* Sticky counter bar */}
        <div
          style={{
            background: WHITE,
            borderTop: `1px solid ${LINE}`,
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <span style={{ fontSize: 10, letterSpacing: 1.2, color: MUTED, textTransform: 'uppercase' }}>
              Your selection
            </span>
            <span
              style={{
                fontFamily: HEAD_FONT,
                fontWeight: 600,
                fontSize: 14,
                color: CHARCOAL,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {item.name} <span style={{ color: MUTED, fontWeight: 400 }}>· {current.name}</span>
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: RED,
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: 0.4,
              flexShrink: 0,
            }}
          >
            <span>Ask at the counter</span>
            <FiArrowRight size={14} />
          </div>
        </div>

        {/* Bottom nav */}
        <nav
          style={{
            background: CREAM,
            borderTop: `1px solid ${LINE}`,
            display: 'flex',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
          <NavTab
            label="Home"
            icon={<LuHouse size={18} strokeWidth={1.75} />}
            active={false}
            onClick={() => onHome?.()}
          />
          <NavTab
            label="Menu"
            icon={<LuLayoutGrid size={18} strokeWidth={1.75} />}
            active
            onClick={onBack}
          />
          <NavTab
            label="Info"
            icon={<LuInfo size={18} strokeWidth={1.75} />}
            active={false}
          />
        </nav>
      </div>
    </div>
  );
}

// ── helpers ──

function SectionHeading({ title }: { title: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 600,
          fontSize: 11,
          letterSpacing: 2,
          color: CHARCOAL,
          textTransform: 'uppercase',
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 6,
          width: 28,
          height: 2,
          background: RED,
          borderRadius: 2,
        }}
      />
    </div>
  );
}

function VegDot({ type, muted = false }: { type: 'veg' | 'nonveg'; muted?: boolean }) {
  const color = type === 'veg' ? VEG : RED;
  return (
    <span
      style={{
        width: 12,
        height: 12,
        border: `1.5px solid ${muted ? `${color}99` : color}`,
        borderRadius: 2,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: color,
          opacity: muted ? 0.7 : 1,
        }}
      />
    </span>
  );
}

function NavTab({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        background: 'none',
        border: 'none',
        padding: '12px 0 14px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        cursor: onClick ? 'pointer' : 'default',
        color: active ? RED : MUTED,
        fontFamily: BODY_FONT,
      }}
    >
      {icon}
      <span style={{ fontSize: 10.5, fontWeight: active ? 600 : 500, letterSpacing: 0.4 }}>
        {label}
      </span>
    </button>
  );
}
