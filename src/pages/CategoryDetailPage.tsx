import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import type { Category, Dish } from '../data/menuData';

interface Props {
  category: Category;
  onBack: () => void;
  onSelectDish?: (dish: Dish) => void;
}

const RED = '#C41230';
const YELLOW = '#FFD700';
const CREAM = '#FDF0EC';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function CategoryDetailPage({ category, onBack, onSelectDish }: Props) {
  const isSpecial = category.isSpecial;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        background: CREAM,
        minHeight: '100vh',
        maxWidth: 430,
        margin: '0 auto',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Sticky red header */}
      <div
        style={{
          background: RED,
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          position: 'sticky',
          top: 0,
          zIndex: 10,
          boxShadow: '0 2px 12px rgba(196,18,48,0.25)',
        }}
      >
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          style={{
            background: 'none',
            border: `1.5px solid ${YELLOW}`,
            borderRadius: 8,
            color: YELLOW,
            width: 32,
            height: 32,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <FiArrowLeft size={16} />
        </motion.button>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h2
            style={{
              fontFamily: "'Bangers', cursive",
              color: '#fff',
              fontSize: 22,
              margin: 0,
              letterSpacing: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 20 }}>{category.emoji}</span>
            {category.name}
          </h2>
          <p
            style={{
              color: YELLOW,
              fontSize: 11,
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {category.description}
          </p>
        </div>
      </div>

      {/* Dish list */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        {category.dishes.map(dish => (
          <motion.div key={dish.id} variants={item} onClick={() => onSelectDish?.(dish)} style={{ cursor: 'pointer' }}>
            <DishCard dish={dish} isSpecialCat={isSpecial} />
          </motion.div>
        ))}
      </motion.div>

      <p
        style={{
          textAlign: 'center',
          color: '#b08a82',
          fontSize: 11,
          padding: '8px 16px 24px',
          margin: 0,
        }}
      >
        * Customisations available on request &middot; Prices include taxes
      </p>
    </motion.div>
  );
}

function DishCard({ dish, isSpecialCat }: { dish: Dish; isSpecialCat?: boolean }) {
  const highlight = isSpecialCat || dish.isSpecial;
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -2, boxShadow: '0 6px 18px rgba(196,18,48,0.14)' }}
      style={{
        background: '#FFFFFF',
        borderRadius: 14,
        padding: 16,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 14,
        boxShadow: '0 2px 12px rgba(196,18,48,0.08)',
        border: highlight ? `1.5px solid ${YELLOW}` : '1px solid rgba(196,18,48,0.1)',
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 12,
          background: CREAM,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          flexShrink: 0,
        }}
      >
        {dish.emoji}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
          <p
            style={{
              fontFamily: "'Bangers', cursive",
              fontSize: 18,
              color: '#1a1a1a',
              margin: 0,
              letterSpacing: 1,
            }}
          >
            {dish.name}
          </p>
          {dish.isPopular && (
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                background: RED,
                color: '#fff',
                padding: '2px 6px',
                borderRadius: 8,
                letterSpacing: 0.5,
              }}
            >
              🔥 HOT
            </span>
          )}
          {dish.isSpecial && (
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                background: YELLOW,
                color: '#7A0000',
                padding: '2px 6px',
                borderRadius: 8,
                letterSpacing: 0.5,
              }}
            >
              ⭐ SPECIAL
            </span>
          )}
        </div>
        <p style={{ fontSize: 11.5, color: '#888', margin: '0 0 6px', lineHeight: 1.5 }}>
          {dish.description}
        </p>
        <span style={{ fontSize: 14, fontWeight: 700, color: RED }}>₹{dish.price}</span>
      </div>
    </motion.div>
  );
}
