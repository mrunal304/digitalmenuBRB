import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCheck } from 'react-icons/fi';
import type { Category, Dish } from '../data/menuData';

const RED = '#C41230';
const YELLOW = '#FFD700';
const CREAM = '#FDF0EC';
const DARK = '#1a1a1a';

interface Combo {
  name: string;
  emoji: string;
  price: number;
  tag: 'POPULAR' | 'BESTSELLER' | null;
}

const COMBO_MAP: Record<string, Combo[]> = {
  'Bomb Rolls': [
    { name: 'Add Bomb Salad', emoji: '🥗', price: 49, tag: 'POPULAR' },
    { name: 'Add Loaded Fries', emoji: '🍟', price: 59, tag: 'BESTSELLER' },
    { name: 'Add Masala Chaas', emoji: '🥛', price: 39, tag: null },
  ],
  'Bomb Bowls': [
    { name: 'Try with Nachos', emoji: '🧀', price: 69, tag: 'POPULAR' },
    { name: 'Add Garlic Bread', emoji: '🥖', price: 45, tag: null },
    { name: 'Add Cold Drink', emoji: '🥤', price: 35, tag: 'BESTSELLER' },
  ],
  'Bomb Panini': [
    { name: 'Add Loaded Fries', emoji: '🍟', price: 59, tag: 'POPULAR' },
    { name: 'Add Coleslaw', emoji: '🥗', price: 39, tag: null },
    { name: 'Add Cold Drink', emoji: '🥤', price: 35, tag: 'BESTSELLER' },
  ],
  'Bomb Salads': [
    { name: 'Add Bomb Roll', emoji: '🌯', price: 150, tag: 'POPULAR' },
    { name: 'Add Garlic Bread', emoji: '🥖', price: 45, tag: null },
  ],
  'Bomb Nachos': [
    { name: 'Add Dip Combo', emoji: '🫙', price: 29, tag: 'POPULAR' },
    { name: 'Add Cold Drink', emoji: '🥤', price: 35, tag: 'BESTSELLER' },
  ],
  'Loaded Fries': [
    { name: 'Add Bomb Roll', emoji: '🌯', price: 150, tag: 'POPULAR' },
    { name: 'Add Cold Drink', emoji: '🥤', price: 35, tag: 'BESTSELLER' },
  ],
  Quesadillas: [
    { name: 'Add Salsa Dip', emoji: '🫙', price: 29, tag: 'POPULAR' },
    { name: 'Add Loaded Fries', emoji: '🍟', price: 59, tag: 'BESTSELLER' },
  ],
  'Build Your Own Bowl': [
    { name: 'Add Loaded Fries', emoji: '🍟', price: 59, tag: 'POPULAR' },
    { name: 'Add Cold Drink', emoji: '🥤', price: 35, tag: 'BESTSELLER' },
  ],
};

const DEFAULT_ADDONS = [
  { id: 1, name: 'Extra Cheese', price: 25 },
  { id: 2, name: 'Extra Sauce', price: 15 },
  { id: 3, name: 'Make it Spicy', price: 0 },
];

interface Props {
  item: Dish;
  category: Category;
  onBack: () => void;
}

export default function ItemDetailPage({ item, category, onBack }: Props) {
  const [qty, setQty] = useState(1);
  const [selectedCombo, setSelectedCombo] = useState<number | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<number[]>([]);

  const combinations = COMBO_MAP[category.name] ?? [];

  const addons = useMemo(() => {
    if (item.extras?.options?.length) {
      return item.extras.options.slice(0, 4).map((o) => ({
        id: o.id,
        name: o.name,
        price: o.price,
      }));
    }
    return DEFAULT_ADDONS;
  }, [item]);

  const comboPrice =
    selectedCombo !== null ? combinations[selectedCombo]?.price ?? 0 : 0;
  const addonsPrice = selectedAddons.reduce(
    (s, id) => s + (addons.find((a) => a.id === id)?.price ?? 0),
    0
  );
  const totalPrice = item.price * qty + comboPrice + addonsPrice;

  const toggleAddon = (id: number) =>
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 60 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        background: CREAM,
        minHeight: '100dvh',
        maxWidth: 430,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Poppins', sans-serif",
        position: 'relative',
      }}
    >
      {/* Hero image area */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 240,
          background: '#FDE8E0',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: 100, lineHeight: 1 }}>{item.emoji}</span>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          aria-label="Back"
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            background: 'rgba(255,255,255,0.95)',
            border: 'none',
            borderRadius: '50%',
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          <FiArrowLeft size={18} color={RED} />
        </motion.button>

        {/* Badge bottom-left */}
        {(item.hot || item.special) && (
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: 16,
              display: 'flex',
              gap: 6,
            }}
          >
            {item.hot && (
              <span
                style={{
                  background: RED,
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 8,
                  letterSpacing: 0.5,
                }}
              >
                🔥 HOT
              </span>
            )}
            {item.special && (
              <span
                style={{
                  background: YELLOW,
                  color: '#7A0000',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 8,
                  letterSpacing: 0.5,
                }}
              >
                ⭐ SPECIAL
              </span>
            )}
          </div>
        )}
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, padding: '14px 16px 120px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Item info card */}
        <Card>
          <h1
            style={{
              fontFamily: "'Bangers', cursive",
              fontSize: 24,
              color: DARK,
              margin: '0 0 4px',
              letterSpacing: 1,
            }}
          >
            {item.name}
          </h1>
          <p style={{ fontSize: 12, color: '#888', margin: '0 0 10px', lineHeight: 1.5 }}>
            {item.desc}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: RED }}>₹{item.price}</span>
            {item.hot && (
              <span
                style={{
                  background: '#E8F6EC',
                  color: '#1B7B3A',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 6,
                  letterSpacing: 0.4,
                }}
              >
                ● Highly Ordered
              </span>
            )}
          </div>
        </Card>

        {/* Best combinations */}
        {combinations.length > 0 && (
          <Card>
            <SectionTitle title="Best Combinations" subtitle="Frequently ordered together" />
            <div
              style={{
                display: 'flex',
                gap: 10,
                overflowX: 'auto',
                paddingBottom: 4,
                marginTop: 10,
                scrollbarWidth: 'none',
              }}
            >
              {combinations.map((c, idx) => {
                const selected = selectedCombo === idx;
                return (
                  <motion.button
                    key={idx}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedCombo(selected ? null : idx)}
                    style={{
                      minWidth: 130,
                      background: selected ? CREAM : '#fff',
                      border: selected ? `2px solid ${RED}` : '1.5px solid rgba(196,18,48,0.15)',
                      borderRadius: 12,
                      padding: 12,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                      cursor: 'pointer',
                      position: 'relative',
                      flexShrink: 0,
                      fontFamily: 'inherit',
                    }}
                  >
                    {c.tag && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -6,
                          right: -6,
                          fontSize: 8,
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: 6,
                          letterSpacing: 0.4,
                          background: c.tag === 'BESTSELLER' ? RED : YELLOW,
                          color: c.tag === 'BESTSELLER' ? '#fff' : '#7A0000',
                        }}
                      >
                        {c.tag}
                      </span>
                    )}
                    <span style={{ fontSize: 32 }}>{c.emoji}</span>
                    <span
                      style={{
                        fontSize: 11,
                        textAlign: 'center',
                        color: DARK,
                        lineHeight: 1.3,
                      }}
                    >
                      {c.name}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: RED }}>+₹{c.price}</span>
                    {selected && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 6,
                          left: 6,
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          background: RED,
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <FiCheck size={12} />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </Card>
        )}

        {/* Customise */}
        <Card>
          <SectionTitle title="Customize" subtitle="Add extras to your order" />
          <div style={{ marginTop: 6 }}>
            {addons.map((a) => {
              const checked = selectedAddons.includes(a.id);
              return (
                <button
                  key={a.id}
                  onClick={() => toggleAddon(a.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid #f5e8e4',
                    background: 'none',
                    border: 'none',
                    borderTop: 'none',
                    borderLeft: 'none',
                    borderRight: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 4,
                        border: `1.5px solid ${RED}`,
                        background: checked ? RED : '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {checked && <FiCheck size={12} color="#fff" />}
                    </span>
                    <span style={{ fontSize: 13, color: DARK }}>{a.name}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: RED }}>
                    {a.price > 0 ? `+₹${a.price}` : 'Free'}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Sticky bottom bar */}
      <div
        style={{
          position: 'sticky',
          bottom: 0,
          background: '#fff',
          borderTop: '1px solid #f0e0da',
          padding: '12px 16px',
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          boxShadow: '0 -4px 16px rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            border: `1.5px solid ${RED}`,
            borderRadius: 10,
            padding: '8px 14px',
          }}
        >
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            style={{
              background: 'none',
              border: 'none',
              color: RED,
              fontSize: 18,
              cursor: 'pointer',
              padding: 0,
              lineHeight: 1,
            }}
          >
            −
          </button>
          <span
            style={{
              fontWeight: 700,
              fontSize: 16,
              color: DARK,
              minWidth: 16,
              textAlign: 'center',
            }}
          >
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => q + 1)}
            style={{
              background: 'none',
              border: 'none',
              color: RED,
              fontSize: 18,
              cursor: 'pointer',
              padding: 0,
              lineHeight: 1,
            }}
          >
            +
          </button>
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          style={{
            flex: 1,
            background: RED,
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            padding: 14,
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
            letterSpacing: 0.5,
            fontFamily: 'inherit',
          }}
        >
          Add Item • ₹{totalPrice}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 14,
        padding: 14,
        boxShadow: '0 2px 12px rgba(196,18,48,0.06)',
        border: '1px solid rgba(196,18,48,0.08)',
      }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <h3
        style={{
          fontFamily: "'Bangers', cursive",
          fontSize: 18,
          color: RED,
          margin: 0,
          letterSpacing: 1,
        }}
      >
        {title}
      </h3>
      <p style={{ fontSize: 11, color: '#888', margin: '2px 0 0' }}>{subtitle}</p>
    </>
  );
}
