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

const RED = '#8B1A1A';
const YELLOW = '#F5C518';
const SOFT_YELLOW = '#F5D78A';
const WHITE = '#FFFFFF';
const DARK = '#1A0000';

const HEAD = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: delay * 0.4, duration: 0.35 },
});

export default function HomePage({ onViewMenu }: Props) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: RED,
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
          background: RED,
          border: `1.5px solid ${YELLOW}`,
          borderRadius: 16,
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
              background: RED,
              border: `2.5px solid ${YELLOW}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: HEAD,
                color: WHITE,
                fontSize: 11,
                fontWeight: 700,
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
              color: WHITE,
              fontSize: 26,
              fontWeight: 700,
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
              color: SOFT_YELLOW,
              fontSize: 13,
              textAlign: 'center',
              margin: 0,
              fontWeight: 400,
            }}
          >
            Freshly Rolled. Boldly Bowled.
          </motion.p>

          <div style={{ width: 36, height: 1.5, background: YELLOW }} />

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
                  border: `1.5px solid ${WHITE}`,
                  borderRadius: 8,
                  padding: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: WHITE,
                  fontSize: 16,
                  background: 'transparent',
                  textDecoration: 'none',
                  lineHeight: 0,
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
            background: YELLOW,
            border: 'none',
            borderRadius: 24,
            color: DARK,
            fontFamily: BODY,
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
          }}
        >
          <FaUtensils /> Explore Our Menu
        </motion.button>

        {/* BOTTOM — Address + Contact + Powered By */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
          <motion.div {...fadeUp(0.6)} style={{ textAlign: 'center' }}>
            <PillLabel>Address</PillLabel>
            <p style={{ fontSize: 12, color: WHITE, lineHeight: 1.6, margin: '8px 0 0', fontWeight: 400 }}>
              Shop No. 8, Trishul Commercial Complex,
              <br />
              Shiv Mandir Road, Ambernath East,
              <br />
              Maharashtra 421501
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.7)} style={{ textAlign: 'center' }}>
            <PillLabel>Contact</PillLabel>
            <p style={{ fontSize: 13, color: WHITE, margin: '8px 0 2px', fontWeight: 500 }}>
              +91 6754567687
            </p>
            <a
              href="https://www.bombrollsandbowls.in"
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 12, color: WHITE, textDecoration: 'underline', fontWeight: 400 }}
            >
              www.bombrollsandbowls.in
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.8)}
            style={{
              textAlign: 'center',
              borderTop: `1px solid rgba(245,197,24,0.3)`,
              paddingTop: 10,
              width: '100%',
            }}
          >
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', margin: '0 0 2px', letterSpacing: '0.04em' }}>
              Powered by
            </p>
            <p
              style={{
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 13,
                color: YELLOW,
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

function PillLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-block',
        border: `1px solid ${YELLOW}`,
        color: YELLOW,
        borderRadius: 20,
        padding: '3px 14px',
        fontSize: 11,
        fontFamily: BODY,
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </span>
  );
}
