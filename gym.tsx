import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingCart, MonitorPlay, CalendarCheck, Megaphone, Dumbbell, Sparkles,
  Banknote, Wrench, Clock3, Truck, Smartphone, BarChart3,
} from 'lucide-react'
import { Slide } from './src/components/Slide'
import { Eyebrow, GradientText, IconChip } from './src/components/elements'
import { riseIn, scaleIn } from './src/components/anim'
import { colors, font, gradient, radius } from './src/theme'
import { Footer, SideMedia, h2Style, leadStyle, coverVeil } from './common'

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

/* ══════════════════════════════════════════ Case study · The Gym Group estate */

const CASE_SECTIONS = [
  {
    icon: Truck,
    label: 'Deployment',
    body: 'Connected retail rolled out nationally with Selecta UK handling logistics, servicing and stock management at every site.',
  },
  {
    icon: Smartphone,
    label: 'Member experience',
    body: 'Touchscreen browsing across performance nutrition, hydration and gym essentials. Virtual product slots extend the range to home delivery and subscriptions.',
  },
  {
    icon: BarChart3,
    label: 'Operator visibility',
    body: 'Real-time analytics on product performance and member behaviour, so the range in each club is tuned to local demand.',
  },
]

const CASE_RESULTS = [
  { v: '575', l: 'Machines live' },
  { v: '252', l: 'Clubs nationwide' },
  { v: '~1M', l: 'Members served' },
  { v: '24/7', l: 'Unattended retail' },
]

const CASE_BRANDS = ['Huel', 'Applied Nutrition', 'Cellucor', 'Vitamin Well', 'Barebells', 'Nocco']

export function GymNetwork() {
  return (
    <Slide>
      <motion.div variants={riseIn}><Eyebrow>Case study</Eyebrow></motion.div>
      <motion.h2 variants={riseIn} style={{ ...h2Style, fontSize: 64 }}>
        The Gym Group <GradientText>national estate.</GradientText>
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 56, flex: 1, minHeight: 0, marginTop: 36 }}>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <motion.p variants={riseIn} style={{ fontSize: 23, lineHeight: 1.5, color: colors.textMuted, margin: 0 }}>
            The largest gym estate in the UK, running connected retail nationwide.
          </motion.p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 30 }}>
            {CASE_SECTIONS.map((s) => (
              <motion.div key={s.label} variants={riseIn} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <IconChip icon={s.icon} size={52} tone="gradient" />
                <div>
                  <div style={{ fontFamily: font.body, fontSize: 15, fontWeight: 700, letterSpacing: 2.2, textTransform: 'uppercase', color: colors.cyan }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 20, color: colors.textMuted, marginTop: 7, lineHeight: 1.45 }}>{s.body}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={riseIn} style={{ marginTop: 'auto', paddingTop: 26 }}>
            <div style={{ fontFamily: font.body, fontSize: 15, fontWeight: 700, letterSpacing: 2.2, textTransform: 'uppercase', color: colors.textFaint }}>
              Brands in range
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
              {CASE_BRANDS.map((b) => (
                <span
                  key={b}
                  style={{
                    fontFamily: font.body, fontSize: 18, fontWeight: 600, color: colors.textMuted,
                    border: `1px solid ${colors.border}`, borderRadius: radius.pill, padding: '8px 18px',
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, minWidth: 0 }}>
          <motion.div
            variants={scaleIn}
            style={{
              flex: 1, minHeight: 0, borderRadius: radius.lg, overflow: 'hidden',
              border: `1px solid ${colors.border}`,
              backgroundImage: 'url("Europa/Bright-Blue_Red-Bull_Campaign_The-Gym-Group_Photo_02.jpg")',
              backgroundSize: 'cover', backgroundPosition: 'center 40%',
            }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {CASE_RESULTS.map((s) => (
              <motion.div
                key={s.l}
                variants={riseIn}
                style={{ background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: radius.md, padding: '20px 16px', textAlign: 'center' }}
              >
                <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 40, letterSpacing: -1, color: colors.cyan, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 15, color: colors.textMuted, marginTop: 8, lineHeight: 1.3 }}>{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </Slide>
  )
}

/* ═══════════════════════════════════════════════════════ Trainer programme */

const TRAINER_POINTS = [
  {
    icon: Dumbbell,
    text: <>Sessions, classes and bundles &mdash; <b style={{ color: colors.text }}>priced and sold by the trainer</b>.</>,
  },
  {
    icon: Banknote,
    text: <>Commission on <b style={{ color: colors.text }}>every product</b> in the plan.</>,
  },
  {
    icon: Smartphone,
    text: <>Sold <b style={{ color: colors.text }}>at the machine and in the app</b>, tracked live.</>,
  },
]

// The app screens carry their own headlines, so they run uncaptioned.
const TRAINER_SCREENS = [
  'trainer/trainer-dashboard.jpeg',
  'trainer/trainer-plan.jpeg',
  'trainer/trainer-bundle.jpeg',
]

export function TrainerProgramme() {
  return (
    <Slide>
      <div style={{ display: 'grid', gridTemplateColumns: '0.78fr 1.62fr', gap: 40, flex: 1, minHeight: 0, alignItems: 'center' }}>
        <div style={{ minWidth: 0 }}>
          <motion.div variants={riseIn}><Eyebrow>Trainer programme</Eyebrow></motion.div>
          <motion.h2 variants={riseIn} style={{ ...h2Style, fontSize: 54 }}>
            Your trainers sell.<br /><GradientText>Everyone earns.</GradientText>
          </motion.h2>
          <motion.p variants={riseIn} style={{ ...leadStyle, fontSize: 21, marginTop: 18 }}>
            Trainers package their sessions, classes and product bundles, then sell them at the machine and in the Bright.Coach app.
          </motion.p>

          <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
            {TRAINER_POINTS.map((p, i) => (
              <motion.div key={i} variants={riseIn} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <IconChip icon={p.icon} size={48} tone="gradient" />
                <span style={{ fontSize: 20, color: colors.textMuted, lineHeight: 1.4 }}>{p.text}</span>
              </motion.div>
            ))}
          </div>

          <motion.p variants={riseIn} style={{ marginTop: 30, color: colors.cyan, fontWeight: 700, fontSize: 22, fontFamily: font.heading, lineHeight: 1.35 }}>
            Better-earning trainers stay longer.
          </motion.p>
        </div>

        {/* The screens are the sell — no frame, they carry their own dark background. */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, alignItems: 'center', minWidth: 0 }}>
          {TRAINER_SCREENS.map((src) => (
            <motion.img
              key={src}
              variants={scaleIn}
              src={src}
              alt=""
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: radius.md }}
            />
          ))}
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
  { label: 'Physical sales / month (@ $4)', values: ['$2,000', '$3,400', '$5,000'] },
  { label: 'Listing fees / month', values: ['$670', '$670', '$670'] },
  { label: 'Retail media / month', values: ['$201', '$201', '$201'] },
  { label: 'DOOH / month', values: ['$134', '$134', '$134'] },
  { label: 'Total gross revenue / month', values: ['$3,005', '$4,405', '$6,005'], bold: true },
  { label: 'Average venue share', values: ['10%', '15%', '20%'], pct: true },
  { label: 'Venue revenue share / month', values: ['$301', '$661', '$1,201'], bold: true },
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
          Based on Bright.Blue&apos;s current UK gym estate numbers and converted to USD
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

      <motion.div variants={riseIn} style={{ marginTop: 20, textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: 17, color: colors.textMuted, fontWeight: 600 }}>
          Commissions are club by club and subject to commercial agreements with each specific venue
        </p>
      </motion.div>
      <Footer />
    </Slide>
  )
}

/* ═══════════════════════════════════════════════════════ Opportunity for gyms */

const GYM_OPPORTUNITY = [
  {
    icon: Banknote,
    title: 'Three revenue lines, one machine',
    desc: 'Retail sales, listing fees and on-screen media — you take a share of all of it.',
  },
  {
    icon: Wrench,
    title: 'Nothing lands on your team',
    desc: 'We install, stock, service and support. No rotas, no stock counts, no extra headcount.',
  },
  {
    icon: Clock3,
    title: 'Open when your staff aren\u2019t',
    desc: 'Members buy at 5am and after close. The club earns around the clock.',
  },
]

export function GymOpportunity() {
  return (
    <Slide padded={false} glow={false}>
      {/* Cover-grade veil: the machine screens are bright right where the copy sits. */}
      <SideMedia src="Europa/Bright-Blue_The-Gym-Group_Connected-Retail_Photo_12.jpg" side="right" position="center 35%" veil={coverVeil} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', zIndex: 3, maxWidth: '52%', padding: '96px 60px 96px 140px' }}>
        <div>
          <motion.div variants={riseIn}><Eyebrow>For club owners</Eyebrow></motion.div>
          <motion.h2 variants={riseIn} style={{ ...h2Style, fontSize: 72 }}>
            New revenue.<br /><GradientText>No additional cost.</GradientText>
          </motion.h2>

          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 26 }}>
            {GYM_OPPORTUNITY.map((b) => (
              <motion.div key={b.title} variants={riseIn} style={{ display: 'flex', alignItems: 'flex-start', gap: 22 }}>
                <IconChip icon={b.icon} size={64} tone="gradient" />
                <div style={{ maxWidth: 560 }}>
                  <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 28 }}>{b.title}</div>
                  <div style={{ fontSize: 21, color: colors.textMuted, marginTop: 6, lineHeight: 1.4 }}>{b.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p variants={riseIn} style={{ marginTop: 40, color: colors.cyan, fontWeight: 700, fontSize: 26, fontFamily: font.heading, maxWidth: 600, lineHeight: 1.35 }}>
            You keep running the club. We run the retail.
          </motion.p>
        </div>
      </div>
      <Footer />
    </Slide>
  )
}
