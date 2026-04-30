import { motion } from 'framer-motion';
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaUtensils,
} from 'react-icons/fa';

interface Props {
  onViewMenu: () => void;
}

const BRICK = '#8B2020';
const CREAM = '#FAF8F4';
const WHITE = '#FFFFFF';
const CHARCOAL = '#1A1710';
const GRAY = '#6B6350';
const STONE = '#E0DDD6';

const HEAD = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.45 },
});

export default function HomePage({ onViewMenu }: Props) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: CREAM,
        fontFamily: BODY,
        padding: 16,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55 }}
        style={{
          width: '100%',
          maxWidth: 360,
          minHeight: 'calc(100vh - 32px)',
          background: WHITE,
          border: `1px solid ${STONE}`,
          borderRadius: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '32px 24px',
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        {/* TOP — Logo + Name + Tagline + Divider + Social */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <motion.div
            {...fadeUp(0.1)}
            style={{
              width: 76,
              height: 76,
              borderRadius: '50%',
              background: BRICK,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 22px rgba(139,32,32,0.18)',
            }}
          >
            <span
              style={{
                fontFamily: HEAD,
                color: WHITE,
                fontSize: 11,
                fontWeight: 600,
                textAlign: 'center',
                lineHeight: 1.3,
                letterSpacing: '0.06em',
              }}
            >
              ROLLS &<br />BOWLS
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            style={{
              fontFamily: HEAD,
              color: CHARCOAL,
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: '0.01em',
              textAlign: 'center',
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Bomb Rolls
            <br />& Bowls
          </motion.h1>

          <motion.p
            {...fadeUp(0.3)}
            style={{
              fontStyle: 'italic',
              color: GRAY,
              fontSize: 13,
              textAlign: 'center',
              margin: 0,
              fontWeight: 400,
            }}
          >
            Freshly Rolled. Boldly Bowled.
          </motion.p>

          <div style={{ width: 36, height: 1.5, background: BRICK }} />

          <motion.div {...fadeUp(0.4)} style={{ display: 'flex', gap: 10, marginTop: 2 }}>
            {[
              { Icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
              { Icon: FaFacebookF, href: 'https://facebook.com', label: 'Facebook' },
              { Icon: FaYoutube, href: 'https://youtube.com', label: 'YouTube' },
            ].map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileTap={{ scale: 0.9 }}
                whileHover={{ y: -2 }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  border: `1px solid ${STONE}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: BRICK,
                  fontSize: 16,
                  background: WHITE,
                  textDecoration: 'none',
                }}
              >
                <Icon />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* MIDDLE — Explore button */}
        <motion.button
          {...fadeUp(0.5)}
          onClick={onViewMenu}
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -1 }}
          style={{
            width: '100%',
            padding: '14px 0',
            background: BRICK,
            border: 'none',
            borderRadius: 24,
            color: WHITE,
            fontFamily: BODY,
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 4px 18px rgba(139,32,32,0.18)',
          }}
        >
          <FaUtensils /> Explore Our Menu
        </motion.button>

        {/* BOTTOM — Address + Contact + Powered By */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
          <motion.div {...fadeUp(0.6)} style={{ textAlign: 'center' }}>
            <SectionLabel>Address</SectionLabel>
            <p style={{ fontSize: 12, color: CHARCOAL, lineHeight: 1.6, margin: '6px 0 0', fontWeight: 400 }}>
              Shop No. 8, Trishul Commercial Complex,
              <br />
              Shiv Mandir Road, Ambernath East,
              <br />
              Maharashtra 421501
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.7)} style={{ textAlign: 'center' }}>
            <SectionLabel>Contact</SectionLabel>
            <p style={{ fontSize: 13, color: CHARCOAL, margin: '6px 0 2px', fontWeight: 500 }}>
              +91 6754567687
            </p>
            <a
              href="https://www.bombrollsandbowls.in"
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 12, color: BRICK, textDecoration: 'underline', fontWeight: 500 }}
            >
              www.bombrollsandbowls.in
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.8)}
            style={{
              textAlign: 'center',
              borderTop: `1px solid ${STONE}`,
              paddingTop: 10,
              width: '100%',
            }}
          >
            <p style={{ fontSize: 10, color: GRAY, margin: '0 0 2px', letterSpacing: '0.04em' }}>
              Powered by
            </p>
            <p
              style={{
                fontFamily: HEAD,
                fontWeight: 600,
                fontSize: 13,
                color: CHARCOAL,
                margin: 0,
                letterSpacing: '0.02em',
              }}
            >
              VyuhX Technologies
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: BODY,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: GRAY,
        borderBottom: '1.5px solid #8B2020',
        display: 'inline-block',
        paddingBottom: 3,
      }}
    >
      {children}
    </div>
  );
}
