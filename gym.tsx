import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingCart, MonitorPlay, CalendarCheck, Megaphone, Dumbbell, Sparkles,
  Users, Store, TrendingUp,
} from 'lucide-react'
import { Slide } from './src/components/Slide'
import { Eyebrow, GradientText, IconChip } from './src/components/elements'
import { riseIn, scaleIn } from './src/components/anim'
import { colors, font, gradient, radius } from './src/theme'
import { Footer, SideMedia, h2Style, leadStyle } from './common'

/* ═══════════════════════════════════════════════ Built for health & fitness */

const OFFERINGS = [
  {
    icon: ShoppingCart,
    title: 'Automated retail',
    desc: '24/7 unattended retail — snacks, drinks, supplements and gym essentials. Instant checkout at the machine.',
  },
  {
    icon: MonitorPlay,
    title: 'Online sales',
    desc: 'Home delivery, subscriptions and try-and-buy — products and services beyond what\u2019s physically stocked.',
  },
  {
    icon: CalendarCheck,
    title: 'Gym self-service',
    desc: 'Day passes, guest passes, memberships, class booking and member surveys — all from the same screen.',
  },
  {
    icon: Megaphone,
    title: 'Retail media',
    desc: 'On-screen brand activations, sponsored placements and DOOH at the point of purchase.',
  },
  {
    icon: Dumbbell,
    title: 'Trainer programme',
    desc: 'Book personal training, explore timetables and promote trainer services to members in-club.',
  },
  {
    icon: Sparkles,
    title: 'Brand activations',
    desc: 'Sampling, product drops and experiential campaigns with closed-loop sales attribution.',
  },
]

export function GymOffering() {
  return (
    <Slide>
      <motion.div variants={riseIn}><Eyebrow>Health &amp; fitness</Eyebrow></motion.div>
      <motion.h2 variants={riseIn} style={{ ...h2Style, fontSize: 72 }}>
        Connected retail, built for <GradientText>health &amp; fitness.</GradientText>
      </motion.h2>
      <motion.p variants={riseIn} style={{ ...leadStyle, maxWidth: 980 }}>
        One platform connecting physical retail, online ordering, venue services and trainer programmes — for members, clubs and brands.
      </motion.p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, flex: 1, alignContent: 'start', marginTop: 44 }}>
        {OFFERINGS.map((o) => (
          <motion.div
            key={o.title}
            variants={riseIn}
            style={{ background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: radius.lg, padding: '32px 34px' }}
          >
            <IconChip icon={o.icon} size={64} tone="gradient" />
            <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 28, marginTop: 22 }}>{o.title}</div>
            <div style={{ fontSize: 20, color: colors.textMuted, marginTop: 10, lineHeight: 1.45 }}>{o.desc}</div>
          </motion.div>
        ))}
      </div>
      <Footer />
    </Slide>
  )
}

/* ═════════════════════════════════════════════════════ The Gym Group rollout */

const ROLLOUT_STATS = [
  { v: '575', l: 'Connected machines live' },
  { v: '252', l: 'Gym venues nationwide' },
  { v: '~1M', l: 'Members reached' },
  { v: '24/7', l: 'Unattended retail' },
]

export function GymNetwork() {
  return (
    <Slide padded={false}>
      <SideMedia
        src="Europa/Bright-Blue_Red-Bull_Campaign_The-Gym-Group_Photo_02.jpg"
        side="right"
        position="center 40%"
      />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', zIndex: 3, maxWidth: '52%', padding: '96px 60px 96px 140px' }}>
        <div>
          <motion.div variants={riseIn}><Eyebrow>Live network</Eyebrow></motion.div>
          <motion.h2 variants={riseIn} style={{ ...h2Style, fontSize: 68 }}>
            The Gym Group <GradientText>nationwide rollout.</GradientText>
          </motion.h2>
          <motion.p variants={riseIn} style={{ ...leadStyle, fontSize: 26 }}>
            Bright.Blue and Selecta UK have deployed next-generation connected retail across the UK&apos;s leading low-cost fitness operator — with virtual product slots, home delivery and real-time analytics at every site.
          </motion.p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20, marginTop: 40 }}>
            {ROLLOUT_STATS.map((s) => (
              <motion.div
                key={s.l}
                variants={riseIn}
                style={{ background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: radius.md, padding: '24px 28px' }}
              >
                <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 44, letterSpacing: -1, color: colors.cyan }}>{s.v}</div>
                <div style={{ fontSize: 18, color: colors.textMuted, marginTop: 6 }}>{s.l}</div>
              </motion.div>
            ))}
          </div>

          <motion.p variants={riseIn} style={{ marginTop: 32, fontSize: 20, color: colors.textMuted, lineHeight: 1.5, maxWidth: 640 }}>
            Featured ranges include Huel, Applied Nutrition, Cellucor, Vitamin Well, Barebells, Nocco and more — curated for performance nutrition and hydration.
          </motion.p>
        </div>
      </div>
      <Footer />
    </Slide>
  )
}

/* ═══════════════════════════════════════════════════ Tiered unit economics */

const TIERS = [
  { name: 'Low', range: '0\u20131,000 members' },
  { name: 'Medium', range: '1,000\u20132,500 members' },
  { name: 'High', range: '2,500+ members' },
]

type EconRow = { label: string; values: [string, string, string]; bold?: boolean; pct?: boolean }

const ECON_ROWS: EconRow[] = [
  { label: 'Unit sales / month', values: ['500', '850', '1,250'] },
  { label: 'Physical sales (@ $4)', values: ['$2,000', '$3,400', '$5,000'] },
  { label: 'Listing fees', values: ['$670', '$670', '$670'] },
  { label: 'Retail media', values: ['$201', '$201', '$201'] },
  { label: 'DOOH', values: ['$134', '$134', '$134'] },
  { label: 'Total gross revenue', values: ['$3,005', '$4,405', '$6,005'], bold: true },
  { label: 'Venue share rate', values: ['10%', '15%', '20%'], pct: true },
  { label: 'Venue revenue share', values: ['$301', '$661', '$1,201'], bold: true },
]

const headCell: CSSProperties = {
  fontFamily: font.heading, fontWeight: 800, fontSize: 22, textAlign: 'center',
  padding: '16px 12px', background: gradient.primary, color: '#fff',
}

const labelCell: CSSProperties = {
  fontFamily: font.body, fontSize: 20, fontWeight: 600, color: colors.textMuted,
  padding: '14px 20px', borderBottom: `1px solid ${colors.border}`,
}

const valueCell = (bold?: boolean): CSSProperties => ({
  fontFamily: font.heading, fontWeight: bold ? 800 : 700, fontSize: bold ? 28 : 24,
  color: colors.cyan, textAlign: 'center', padding: '14px 12px',
  borderBottom: `1px solid ${colors.border}`, fontVariantNumeric: 'tabular-nums',
})

export function UnitEconomics() {
  return (
    <Slide>
      <motion.div variants={riseIn} style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 34, letterSpacing: -0.5 }}>
          Bright.Blue Gym Tiered Unit Economics <span style={{ color: colors.textMuted }}>(USD)</span>
        </div>
        <div style={{ marginTop: 10, fontSize: 22, fontWeight: 700, color: colors.cyan }}>
          Per machine / per month &middot; $4.00 basket
        </div>
      </motion.div>

      <motion.div variants={riseIn} style={{ display: 'flex', gap: 48, justifyContent: 'center', marginTop: 28, fontSize: 20, color: colors.textMuted }}>
        <span><b style={{ color: colors.text }}>Basket value:</b> $4.00</span>
        <span><b style={{ color: colors.text }}>GBP to USD FX rate:</b> 1.34</span>
      </motion.div>

      <motion.div
        variants={scaleIn}
        style={{
          marginTop: 36, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column',
          border: `1px solid ${colors.border}`, borderRadius: radius.lg, overflow: 'hidden',
          background: colors.surface,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(3, 1fr)' }}>
          <div style={{ ...headCell, textAlign: 'left', paddingLeft: 24, background: colors.bgDeep, color: colors.textFaint, fontSize: 16, letterSpacing: 2, textTransform: 'uppercase' }} />
          {TIERS.map((t) => (
            <div key={t.name} style={headCell}>
              <div>{t.name}</div>
              <div style={{ fontSize: 14, fontWeight: 600, opacity: 0.85, marginTop: 4 }}>{t.range}</div>
            </div>
          ))}
        </div>

        {ECON_ROWS.map((row) => (
          <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(3, 1fr)', background: row.bold ? 'rgba(24,62,246,0.06)' : undefined }}>
            <div style={{ ...labelCell, fontWeight: row.bold ? 800 : 600, color: row.bold ? colors.text : colors.textMuted }}>{row.label}</div>
            {row.values.map((v) => (
              <div key={v} style={valueCell(row.bold)}>{v}</div>
            ))}
          </div>
        ))}
      </motion.div>

      <motion.p variants={riseIn} style={{ marginTop: 20, fontSize: 17, color: colors.textFaint, textAlign: 'center' }}>
        Average basket value based on UK gym estate, converted at 1.34 FX rate
      </motion.p>
      <Footer />
    </Slide>
  )
}

/* ═══════════════════════════════════════════════════════ Opportunity for gyms */

const GYM_OPPORTUNITY = [
  { icon: Users, text: <>Reach <b style={{ color: colors.text }}>~1M members</b> in high-dwell fitness environments.</> },
  { icon: Store, text: <>Product placement, retail media and sampling <b style={{ color: colors.text }}>at point of sale</b>.</> },
  { icon: TrendingUp, text: <>Real-time analytics, engagement and <b style={{ color: colors.text }}>closed-loop attribution</b>.</> },
]

export function GymOpportunity() {
  return (
    <Slide padded={false} glow={false}>
      <SideMedia src="Europa/Bright-Blue_The-Gym-Group_Connected-Retail_Photo_12.jpg" side="right" position="center 35%" />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', zIndex: 3, maxWidth: '50%', padding: '96px 60px 96px 140px' }}>
        <div>
          <motion.div variants={riseIn}><Eyebrow>The opportunity</Eyebrow></motion.div>
          <motion.h2 variants={riseIn} style={{ ...h2Style, fontSize: 68 }}>
            The opportunity for <GradientText>gym operators.</GradientText>
          </motion.h2>
          <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 22 }}>
            {GYM_OPPORTUNITY.map((b, i) => (
              <motion.div key={i} variants={riseIn} style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                <IconChip icon={b.icon} size={64} tone="gradient" />
                <span style={{ fontSize: 26, color: colors.textMuted, maxWidth: 560, lineHeight: 1.35 }}>{b.text}</span>
              </motion.div>
            ))}
          </div>
          <motion.p variants={riseIn} style={{ marginTop: 36, color: colors.cyan, fontWeight: 700, fontSize: 24, fontFamily: font.heading, maxWidth: 560, lineHeight: 1.35 }}>
            New retail and media revenue — with less pressure on in-club teams.
          </motion.p>
        </div>
      </div>
      <Footer />
    </Slide>
  )
}
