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

const RED = '#C41230';
const YELLOW = '#FFD700';
const DARK_RED = '#8B0000';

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
        backgroundColor: RED,
        backgroundImage: `repeating-linear-gradient(
          45deg, transparent, transparent 40px,
          rgba(0,0,0,0.04) 40px, rgba(0,0,0,0.04) 80px
        ), radial-gradient(ellipse at center, #D41A35 0%, #A01020 100%)`,
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: 360,
          minHeight: 'calc(100vh - 40px)',
          margin: 20,
          border: `2.5px solid ${YELLOW}`,
          outline: `1.5px solid ${YELLOW}`,
          outlineOffset: -10,
          borderRadius: 16,
          background: 'rgba(0,0,0,0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          padding: '20px 24px',
          boxSizing: 'border-box',
        }}
      >
        {/* TOP — Logo + Name + Tagline + Divider + Social */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <motion.div
            {...fadeUp(0.1)}
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              border: `3px solid ${YELLOW}`,
              background: RED,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 0 4px rgba(255,215,0,0.2)',
            }}
          >
            <span
              style={{
                fontFamily: "'Bangers', cursive",
                color: YELLOW,
                fontSize: 10,
                textAlign: 'center',
                lineHeight: 1.3,
                letterSpacing: '0.05em',
              }}
            >
              ROLLS &<br />BOWLS
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            style={{
              fontFamily: "'Bangers', cursive",
              color: '#fff',
              fontSize: 36,
              letterSpacing: 2,
              textAlign: 'center',
              lineHeight: 1.15,
              margin: 0,
              textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
            }}
          >
            BOMB ROLLS
            <br />& BOWLS
          </motion.h1>

          <motion.p
            {...fadeUp(0.3)}
            style={{
              fontStyle: 'italic',
              color: YELLOW,
              fontSize: 12,
              textAlign: 'center',
              margin: 0,
            }}
          >
            Freshly Rolled. Boldly Bowled.
          </motion.p>

          <div style={{ width: 40, height: 2, background: YELLOW, borderRadius: 2 }} />

          <motion.div {...fadeUp(0.4)} style={{ display: 'flex', gap: 12, marginTop: 4 }}>
            {[
              { Icon: FaInstagram, href: 'https://instagram.com' },
              { Icon: FaFacebookF, href: 'https://facebook.com' },
              { Icon: FaYoutube, href: 'https://youtube.com' },
            ].map(({ Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                whileTap={{ scale: 0.88 }}
                whileHover={{ y: -2 }}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  border: `1.5px solid ${YELLOW}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: YELLOW,
                  fontSize: 18,
                  background: 'rgba(255,215,0,0.08)',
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
          whileTap={{ scale: 0.96 }}
          whileHover={{ scale: 1.02 }}
          style={{
            width: '100%',
            padding: '14px 0',
            background: YELLOW,
            border: 'none',
            borderRadius: 50,
            color: DARK_RED,
            fontWeight: 800,
            fontSize: 14,
            letterSpacing: 2,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 4px 20px rgba(255,215,0,0.4)',
          }}
        >
          <FaUtensils /> EXPLORE OUR MENU
        </motion.button>

        {/* BOTTOM — Address + Contact + Powered By */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
          <motion.div {...fadeUp(0.6)} style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-block',
                border: `1.5px solid ${YELLOW}`,
                borderRadius: 50,
                padding: '3px 20px',
                fontWeight: 600,
                fontSize: 10,
                letterSpacing: 2,
                color: YELLOW,
                marginBottom: 6,
              }}
            >
              ADDRESS
            </div>
            <p style={{ fontSize: 11, color: '#fff', lineHeight: 1.6, margin: 0 }}>
              Shop No. 8, Trishul Commercial Complex,
              <br />
              Shiv Mandir Road, Ambernath East,
              <br />
              Maharashtra 421501
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.7)} style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-block',
                border: `1.5px solid ${YELLOW}`,
                borderRadius: 50,
                padding: '3px 20px',
                fontWeight: 600,
                fontSize: 10,
                letterSpacing: 2,
                color: YELLOW,
                marginBottom: 6,
              }}
            >
              CONTACT
            </div>
            <p style={{ fontSize: 12, color: '#fff', margin: '0 0 2px' }}>+91 6754567687</p>
            <a
              href="https://www.bombrollsandbowls.in"
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 12, color: YELLOW, textDecoration: 'underline' }}
            >
              www.bombrollsandbowls.in
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.8)}
            style={{
              textAlign: 'center',
              borderTop: '1px solid rgba(255,215,0,0.3)',
              paddingTop: 8,
              width: '100%',
            }}
          >
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', margin: '0 0 2px' }}>
              Powered by
            </p>
            <p style={{ fontWeight: 700, fontSize: 12, color: YELLOW, margin: 0, letterSpacing: 1 }}>
              VyuhX Technologies
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
