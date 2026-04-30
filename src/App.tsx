import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Category, Dish } from './data/menuData';
import HomePage from './pages/HomePage';
import CategoryListPage from './pages/CategoryListPage';
import CategoryDetailPage from './pages/CategoryDetailPage';
import ItemDetailPage from './pages/ItemDetailPage';

export type Screen = 'home' | 'categories' | 'detail' | 'item';

function LogoSplash() {
  return (
    <motion.div
      key="splash"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#FAF8F4',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 999,
        gap: '14px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        style={{
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: '#8B2020',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 22px rgba(139,32,32,0.22)',
        }}
      >
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            color: '#FFFFFF',
            fontSize: '12px',
            fontWeight: 600,
            textAlign: 'center',
            lineHeight: 1.3,
            letterSpacing: '0.06em',
          }}
        >
          ROLLS &<br />BOWLS
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        style={{
          fontFamily: "'Playfair Display', serif",
          color: '#1A1710',
          fontSize: '20px',
          fontWeight: 500,
          letterSpacing: '0.02em',
          margin: 0,
        }}
      >
        BOMB ROLLS & BOWLS
      </motion.p>
    </motion.div>
  );
}

interface NavExtras {
  category?: Category;
  item?: Dish;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [showSplash, setShowSplash] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedItem, setSelectedItem] = useState<Dish | null>(null);

  const navigate = (target: Screen, extra: NavExtras = {}) => {
    setShowSplash(true);
    setTimeout(() => {
      if (extra.category) setSelectedCategory(extra.category);
      if (extra.item) setSelectedItem(extra.item);
      setScreen(target);
      setTimeout(() => {
        setShowSplash(false);
      }, 300);
    }, 900);
  };

  const navigateToDish = (dish: Dish, cat: Category) => {
    navigate('item', { item: dish, category: cat });
  };

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        background: '#FAF8F4',
        overflow: 'visible',
      }}
    >
      <AnimatePresence>{showSplash && <LogoSplash />}</AnimatePresence>

      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HomePage onViewMenu={() => navigate('categories')} />
          </motion.div>
        )}

        {screen === 'categories' && (
          <motion.div
            key="categories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CategoryListPage
              onBack={() => navigate('home')}
              onSelect={(cat) => navigate('detail', { category: cat })}
            />
          </motion.div>
        )}

        {screen === 'detail' && selectedCategory && (
          <motion.div
            key="detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CategoryDetailPage
              category={selectedCategory}
              onBack={() => navigate('categories')}
              onSelectDish={(dish) => navigate('item', { item: dish })}
            />
          </motion.div>
        )}

        {screen === 'item' && selectedItem && selectedCategory && (
          <motion.div
            key="item"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ItemDetailPage
              item={selectedItem}
              category={selectedCategory}
              onBack={() => navigate('detail')}
              onHome={() => navigate('home')}
              onSelectDish={navigateToDish}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
