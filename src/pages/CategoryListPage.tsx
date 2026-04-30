import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiSearch } from 'react-icons/fi';
import { LuHouse, LuLayoutGrid, LuInfo } from 'react-icons/lu';
import { categories } from '../data/menuData';
import type { Category } from '../data/menuData';

import imgRolls from '@assets/image_1777016784304.png';
import imgBowls from '@assets/image_1777017268750.png';
import imgSalads from '@assets/image_1777017283991.png';
import imgPanini from '@assets/image_1777017295237.png';
import imgNachos from '@assets/image_1777017305862.png';
import imgFries from '@assets/image_1777017316439.png';
import imgQuesadillas from '@assets/image_1777017326776.png';

interface Props {
  onSelect: (cat: Category) => void;
  onBack: () => void;
}

const BRICK = '#8B2020';
const CREAM = '#FAF8F4';
const WHITE = '#FFFFFF';
const CHARCOAL = '#1A1710';
const GRAY = '#6B6350';
const STONE = '#E0DDD6';

const CATEGORY_IMAGES: Record<string, string> = {
  'bomb-rolls': imgRolls,
  'bomb-bowls': imgBowls,
  'bomb-panini': imgPanini,
  'bomb-salads': imgSalads,
  'bomb-nachos': imgNachos,
  'loaded-fries': imgFries,
  quesadillas: imgQuesadillas,
  'build-your-own-bowl': imgBowls,
};

const HEAD = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

export default function CategoryListPage({ onSelect, onBack }: Props) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'info'>('menu');

  const totalDishes = useMemo(
    () => categories.reduce((n, c) => n + c.dishes.length, 0),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories
      .map((cat) => {
        const nameMatch = cat.name.toLowerCase().includes(q);
        const dishMatch = cat.dishes.some((d) => d.name.toLowerCase().includes(q));
        return nameMatch || dishMatch ? cat : null;
      })
      .filter((c): c is Category => c !== null);
  }, [query]);

  return (
    <div
      style={{
        background: CREAM,
        minHeight: '100dvh',
        maxWidth: 430,
        margin: '0 auto',
        fontFamily: BODY,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Sticky white header */}
      <div
        style={{
          background: WHITE,
          padding: '14px 16px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          position: 'sticky',
          top: 0,
          zIndex: 20,
          borderBottom: `1px solid ${STONE}`,
        }}
      >
        <button
          onClick={onBack}
          aria-label="Back"
          style={{
            background: 'transparent',
            border: `1px solid ${STONE}`,
            borderRadius: 8,
            color: CHARCOAL,
            width: 34,
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <FiChevronLeft size={18} />
        </button>
        <div style={{ flex: 1, textAlign: 'center', paddingRight: 34 }}>
          <h1
            style={{
              fontFamily: HEAD,
              color: CHARCOAL,
              fontSize: 20,
              margin: 0,
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            Our Menu
          </h1>
          <p
            style={{
              color: GRAY,
              fontSize: 11,
              margin: '2px 0 0',
              fontWeight: 400,
              letterSpacing: '0.02em',
            }}
          >
            {categories.length} categories &middot; {totalDishes} dishes
          </p>
        </div>
      </div>

      {/* Search bar */}
      <div style={{ margin: '14px 16px 6px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: WHITE,
            border: `1px solid ${STONE}`,
            borderRadius: 24,
            padding: '10px 16px',
          }}
        >
          <FiSearch size={15} color={GRAY} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: BODY,
              fontSize: 13,
              color: CHARCOAL,
            }}
          />
        </div>
      </div>

      {/* Section label with red underline */}
      <div style={{ padding: '8px 16px 10px' }}>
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
          All Categories
        </span>
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          padding: '0 16px 90px',
          flex: 1,
        }}
      >
        {filtered.map((cat, i) => (
          <CategoryTile
            key={cat.id}
            cat={cat}
            index={i}
            onClick={() => onSelect(cat)}
          />
        ))}
        {filtered.length === 0 && (
          <p
            style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              color: GRAY,
              fontSize: 13,
              padding: '40px 16px',
            }}
          >
            No matches for "{query}"
          </p>
        )}
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 430,
          height: 64,
          background: WHITE,
          borderTop: `1px solid ${STONE}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 30,
        }}
      >
        <NavTab
          icon={<LuHouse size={20} />}
          label="Home"
          active={activeTab === 'home'}
          onClick={() => setActiveTab('home')}
        />
        <NavTab
          icon={<LuLayoutGrid size={20} />}
          label="Menu"
          active={activeTab === 'menu'}
          onClick={() => setActiveTab('menu')}
        />
        <NavTab
          icon={<LuInfo size={20} />}
          label="Info"
          active={activeTab === 'info'}
          onClick={() => setActiveTab('info')}
        />
      </div>
    </div>
  );
}

function CategoryTile({
  cat,
  index,
  onClick,
}: {
  cat: Category;
  index: number;
  onClick: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = CATEGORY_IMAGES[cat.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut', delay: index * 0.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        background: WHITE,
        border: `1px solid ${STONE}`,
        borderRadius: 10,
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          height: 110,
          background: CREAM,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {src && !imgFailed ? (
          <img
            src={src}
            alt={cat.name}
            onError={() => setImgFailed(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
        ) : (
          <span style={{ fontSize: 32 }}>{cat.emoji}</span>
        )}
      </div>

      <div style={{ padding: '10px 12px 12px' }}>
        <h3
          style={{
            fontFamily: HEAD,
            fontSize: 16,
            color: CHARCOAL,
            margin: 0,
            fontWeight: 600,
            letterSpacing: '0.01em',
          }}
        >
          {cat.name}
        </h3>
        <p
          style={{
            fontFamily: BODY,
            fontSize: 11.5,
            color: GRAY,
            margin: '3px 0 0',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            minHeight: 32,
          }}
        >
          {cat.description}
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 8,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: BODY,
              fontWeight: 500,
              fontSize: 11,
              color: GRAY,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: BRICK,
                display: 'inline-block',
              }}
            />
            {cat.dishes.length} {cat.dishes.length === 1 ? 'item' : 'items'}
          </span>
          <FiChevronRight size={16} color={BRICK} />
        </div>
      </div>
    </motion.div>
  );
}

function NavTab({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        color: active ? BRICK : GRAY,
        padding: '6px 0',
        position: 'relative',
      }}
    >
      {icon}
      <span style={{ fontFamily: BODY, fontSize: 10, fontWeight: 600, letterSpacing: '0.04em' }}>
        {label}
      </span>
      {active && (
        <span
          style={{
            position: 'absolute',
            bottom: -2,
            width: 4,
            height: 4,
            borderRadius: '50%',
            background: BRICK,
          }}
        />
      )}
    </button>
  );
}
