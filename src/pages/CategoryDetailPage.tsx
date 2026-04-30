import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import type { Category, Dish } from '../data/menuData';

interface Props {
  category: Category;
  onBack: () => void;
  onSelectDish?: (dish: Dish) => void;
}

const BRICK = '#8B2020';
const CREAM = '#FAF8F4';
const WHITE = '#FFFFFF';
const CHARCOAL = '#1A1710';
const GRAY = '#6B6350';
const STONE = '#E0DDD6';

const HEAD = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};

export default function CategoryDetailPage({ category, onBack, onSelectDish }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
      style={{
        background: CREAM,
        minHeight: '100vh',
        maxWidth: 430,
        margin: '0 auto',
        fontFamily: BODY,
      }}
    >
      {/* Sticky white header */}
      <div
        style={{
          background: WHITE,
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          position: 'sticky',
          top: 0,
          zIndex: 10,
          borderBottom: `1px solid ${STONE}`,
        }}
      >
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          aria-label="Back"
          style={{
            background: 'transparent',
            border: `1px solid ${STONE}`,
            borderRadius: 8,
            color: CHARCOAL,
            width: 34,
            height: 34,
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
              fontFamily: HEAD,
              color: CHARCOAL,
              fontSize: 19,
              margin: 0,
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            {category.name}
          </h2>
          <p
            style={{
              color: GRAY,
              fontSize: 11.5,
              margin: '1px 0 0',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              fontWeight: 400,
            }}
          >
            {category.description}
          </p>
        </div>
      </div>

      {/* Section label */}
      <div style={{ padding: '14px 16px 6px' }}>
        <span
          style={{
            display: 'inline-block',
            fontFamily: BODY,
            fontWeight: 600,
            fontSize: 11,
            color: GRAY,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            borderBottom: `1.5px solid ${BRICK}`,
            paddingBottom: 4,
          }}
        >
          {category.dishes.length} {category.dishes.length === 1 ? 'Dish' : 'Dishes'}
        </span>
      </div>

      {/* Dish list */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}
      >
        {category.dishes.map((dish) => (
          <motion.div
            key={dish.id}
            variants={item}
            onClick={() => onSelectDish?.(dish)}
            style={{ cursor: 'pointer' }}
          >
            <DishCard dish={dish} />
          </motion.div>
        ))}
      </motion.div>

      <p
        style={{
          textAlign: 'center',
          color: GRAY,
          fontSize: 11,
          padding: '4px 16px 24px',
          margin: 0,
          fontWeight: 400,
        }}
      >
        Customisations available on request &middot; Prices include taxes
      </p>
    </motion.div>
  );
}

function DishCard({ dish }: { dish: Dish }) {
  return (
    <motion.div
      whileTap={{ scale: 0.985 }}
      style={{
        background: WHITE,
        borderRadius: 10,
        padding: 14,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 14,
        border: `1px solid ${STONE}`,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
          <p
            style={{
              fontFamily: HEAD,
              fontSize: 16,
              color: CHARCOAL,
              margin: 0,
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            {dish.name}
          </p>
          {dish.isPopular && (
            <span
              style={{
                fontSize: 9,
                fontWeight: 600,
                background: BRICK,
                color: WHITE,
                padding: '2px 7px',
                borderRadius: 8,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Hot
            </span>
          )}
          {dish.isSpecial && (
            <span
              style={{
                fontSize: 9,
                fontWeight: 600,
                background: CHARCOAL,
                color: WHITE,
                padding: '2px 7px',
                borderRadius: 8,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Special
            </span>
          )}
        </div>
        <p
          style={{
            fontSize: 12,
            color: GRAY,
            margin: '0 0 8px',
            lineHeight: 1.5,
            fontWeight: 400,
          }}
        >
          {dish.description}
        </p>
        <span
          style={{
            fontFamily: HEAD,
            fontSize: 15,
            fontWeight: 600,
            color: CHARCOAL,
          }}
        >
          ₹{dish.price}
        </span>
      </div>
    </motion.div>
  );
}
