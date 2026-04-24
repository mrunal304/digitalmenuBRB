import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiSearch, FiHome, FiGrid, FiInfo } from 'react-icons/fi';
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

const RED = '#C8102E';
const YELLOW = '#FFD700';
const DARK = '#1A0A0A';
const BG = '#FFF5F5';
const MUTED = '#9A8080';
const BORDER = '#f5e0e0';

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

const FONT_HEAD = "'Bebas Neue', 'Bangers', sans-serif";
const FONT_BODY = "'Nunito', 'Poppins', sans-serif";

export default function CategoryListPage({ onSelect, onBack }: Props) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'info'>('home');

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
        background: BG,
        minHeight: '100dvh',
        maxWidth: 430,
        margin: '0 auto',
        fontFamily: FONT_BODY,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Sticky header */}
      <div
        style={{
          background: RED,
          padding: '14px 16px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <button
          onClick={onBack}
          aria-label="Back"
          style={{
            background: 'rgba(255,255,255,0.18)',
            border: 'none',
            borderRadius: 8,
            color: '#fff',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <FiChevronLeft size={18} />
        </button>
        <div style={{ flex: 1, textAlign: 'center', paddingRight: 32 }}>
          <h1
            style={{
              fontFamily: FONT_HEAD,
              color: '#fff',
              fontSize: 22,
              margin: 0,
              letterSpacing: '0.05em',
              fontWeight: 400,
            }}
          >
            OUR MENU
          </h1>
          <p
            style={{
              color: YELLOW,
              fontSize: 12,
              margin: '2px 0 0',
              fontWeight: 600,
            }}
          >
            {categories.length} categories &middot; {totalDishes} dishes
          </p>
        </div>
      </div>

      {/* Search bar */}
      <div style={{ margin: '12px 16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: '#fff',
            border: `1px solid ${BORDER}`,
            borderRadius: 50,
            padding: '10px 16px',
          }}
        >
          <FiSearch size={16} color={RED} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: FONT_BODY,
              fontSize: 13,
              color: DARK,
            }}
          />
        </div>
      </div>

      {/* Section label */}
      <p
        style={{
          margin: '4px 16px 8px',
          fontFamily: FONT_BODY,
          fontWeight: 600,
          fontSize: 13,
          color: RED,
        }}
      >
        All Categories
      </p>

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
              color: MUTED,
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
          height: 60,
          background: '#fff',
          borderTop: `1px solid ${BORDER}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 30,
        }}
      >
        <NavTab
          icon={<FiHome size={20} />}
          label="Home"
          active={activeTab === 'home'}
          onClick={() => setActiveTab('home')}
        />
        <NavTab
          icon={<FiGrid size={20} />}
          label="Menu"
          active={activeTab === 'menu'}
          onClick={() => setActiveTab('menu')}
        />
        <NavTab
          icon={<FiInfo size={20} />}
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut', delay: index * 0.06 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        background: '#fff',
        border: `1px solid ${BORDER}`,
        borderRadius: 18,
        boxShadow: '0 2px 12px rgba(200,16,46,0.07)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 150ms ease',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          height: 110,
          background: '#FFF0F0',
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
            fontFamily: FONT_HEAD,
            fontSize: 16,
            color: DARK,
            margin: 0,
            letterSpacing: '0.03em',
            fontWeight: 400,
          }}
        >
          {cat.name}
        </h3>
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 11,
            color: MUTED,
            margin: '2px 0 0',
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            minHeight: 30,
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
              background: '#FFF0F0',
              color: RED,
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 10,
              padding: '3px 10px',
              borderRadius: 20,
            }}
          >
            {cat.dishes.length} {cat.dishes.length === 1 ? 'item' : 'items'}
          </span>
          <FiChevronRight size={18} color={RED} />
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
  const color = active ? RED : '#C8B0B0';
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
        gap: 2,
        color,
        padding: '6px 0',
      }}
    >
      {icon}
      <span style={{ fontFamily: FONT_BODY, fontSize: 10, fontWeight: 600 }}>
        {label}
      </span>
    </button>
  );
}
