import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  CalendarClock,
  Image,
  Share2,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { useRef } from 'react'
import { HeroSection } from '@/components/landing/HeroSection'
import { Button } from '@/components/ui/button'
import { platforms } from '@/data/demo'

const features = [
  {
    icon: CalendarClock,
    title: 'Smart scheduling',
    description: 'Queue once. Hit peak windows per platform automatically.',
    accent: 'from-teal-400/30 to-transparent',
  },
  {
    icon: Share2,
    title: 'Multi-platform publish',
    description: 'X, LinkedIn, Instagram, Facebook, YouTube, TikTok, Threads, Pinterest.',
    accent: 'from-coral/30 to-transparent',
  },
  {
    icon: Sparkles,
    title: 'AI captions',
    description: 'Tone-matched copy for every network without rewriting by hand.',
    accent: 'from-lime/25 to-transparent',
  },
  {
    icon: Workflow,
    title: 'Automations',
    description: 'Blog triggers, failed retries, and best-time publishing rules.',
    accent: 'from-teal-300/25 to-transparent',
  },
  {
    icon: Image,
    title: 'Media library',
    description: 'Keep creatives, carousels, and brand kits ready to attach.',
    accent: 'from-coral/20 to-transparent',
  },
  {
    icon: BarChart3,
    title: 'Engagement analytics',
    description: 'Reach, likes, comments, and shares — one pulse across accounts.',
    accent: 'from-lime/20 to-transparent',
  },
]

const plans = [
  {
    name: 'Starter',
    price: '19',
    desc: 'Creators getting started',
    features: ['3 connected platforms', '60 posts / month', 'Basic calendar', 'Email support'],
  },
  {
    name: 'Growth',
    price: '49',
    desc: 'Teams shipping daily',
    features: ['Unlimited platforms', 'Unlimited posts', 'Automations', 'Analytics', 'Priority support'],
    popular: true,
  },
  {
    name: 'Agency',
    price: '129',
    desc: 'Multi-brand workspaces',
    features: ['Client workspaces', 'Approvals', 'API access', 'SSO', 'Dedicated success'],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

export default function Landing() {
  const platformsRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: platformsRef,
    offset: ['start end', 'end start'],
  })
  const marqueeX = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])

  return (
    <div className="bg-ink text-white">
      <HeroSection />

      <section id="features" className="relative overflow-hidden px-5 py-28 sm:px-8 md:px-16 lg:px-20">
        <div className="pointer-events-none absolute inset-0 aurora-mesh opacity-40" />
        <div className="relative mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm tracking-[0.22em] text-teal-300 uppercase">Features</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl md:text-6xl">
              Built like a studio.
              <br />
              <span className="text-white/45">Not another admin panel.</span>
            </h2>
          </motion.div>

          <div className="mt-16 space-y-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`liquid-glass-strong group relative flex flex-col gap-6 overflow-hidden rounded-[1.75rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${
                  i % 2 === 1 ? 'sm:flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-y-0 ${i % 2 === 0 ? 'left-0' : 'right-0'} w-1/2 bg-gradient-to-r ${feature.accent}`}
                />
                <div className="relative flex items-start gap-5">
                  <span className="font-display text-4xl text-white/15 tabular-nums sm:text-5xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="mb-3 inline-flex rounded-2xl bg-white/10 p-3 text-lime">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight">{feature.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="relative h-6 w-6 shrink-0 text-white/25 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="platforms"
        ref={platformsRef}
        className="relative overflow-hidden border-y border-white/5 py-24"
      >
        <div className="mx-auto mb-12 max-w-6xl px-5 sm:px-8 md:px-16 lg:px-20">
          <motion.div {...fadeUp}>
            <p className="text-sm tracking-[0.22em] text-coral uppercase">Platforms</p>
            <h2 className="font-display mt-4 max-w-2xl text-4xl font-medium tracking-tight sm:text-5xl">
              Meet audiences where they already scroll
            </h2>
          </motion.div>
        </div>
        <motion.div style={{ x: marqueeX }} className="flex w-max gap-4 px-5">
          {[...platforms, ...platforms].map((platform, i) => (
            <div
              key={`${platform.id}-${i}`}
              className="liquid-glass min-w-[220px] rounded-[1.5rem] px-6 py-5"
            >
              <p className="font-display text-lg">{platform.name}</p>
              <p className="mt-1 text-sm text-white/50">{platform.handle}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="pricing" className="relative px-5 py-28 sm:px-8 md:px-16 lg:px-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-sm tracking-[0.22em] text-lime uppercase">Pricing</p>
            <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
              Plans that scale with your publish rhythm
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={`liquid-glass-strong relative rounded-[2rem] p-7 ${
                  plan.popular ? 'lg:-translate-y-3 ring-1 ring-lime/40' : ''
                }`}
              >
                {plan.popular ? (
                  <span className="absolute top-5 right-5 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
                    Most chosen
                  </span>
                ) : null}
                <p className="font-display text-xl">{plan.name}</p>
                <p className="mt-1 text-sm text-white/50">{plan.desc}</p>
                <p className="font-display mt-6 text-5xl font-medium tracking-tight">
                  <span className="text-2xl align-top text-white/40">$</span>
                  {plan.price}
                  <span className="ml-1 text-base font-normal text-white/40">/mo</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-white/70">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className="mt-8 block">
                  <Button className="w-full" variant={plan.popular ? 'lime' : 'outline'}>
                    Get started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 md:px-16 lg:px-20">
        <motion.div
          {...fadeUp}
          className="relative mx-auto flex max-w-6xl flex-col overflow-hidden rounded-[2.5rem] px-8 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-12"
        >
          <div className="absolute inset-0 aurora-mesh" />
          <div className="absolute inset-0 noise-overlay" />
          <div className="relative max-w-xl">
            <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Stop pasting the same caption eight times.
            </h2>
            <p className="mt-4 text-white/60">
              Open a workspace, connect your networks, and orchestrate your next multi-platform burst.
            </p>
          </div>
          <div className="relative mt-8 flex gap-3 sm:mt-0">
            <Link to="/register">
              <Button size="lg" variant="lime">
                Start free
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                Sign in
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-white/5 px-5 py-8 text-sm text-white/40 sm:px-8 md:px-16 lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display tracking-wide">
            © {new Date().getFullYear()} Social Media Auto-Poster
          </p>
          <div className="flex gap-5">
            <a href="#features" className="hover:text-lime">Features</a>
            <a href="#platforms" className="hover:text-lime">Platforms</a>
            <a href="#pricing" className="hover:text-lime">Pricing</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
