import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from 'recharts'
import {
  ArrowUpRight,
  PenSquare,
  Radio,
} from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import { analyticsSeries } from '@/data/demo'
import { formatDateTime, formatNumber } from '@/lib/utils'
import { useAuthStore } from '@/store/useAuthStore'
import { usePostStore } from '@/store/usePostStore'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)
  const { posts, platforms } = usePostStore()
  const published = posts.filter((p) => p.status === 'published')
  const scheduled = posts.filter((p) => p.status === 'scheduled')
  const connected = platforms.filter((p) => p.connected)
  const totalReach = published.reduce((sum, p) => sum + p.engagement.reach, 0)
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-6 sm:px-7">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm tracking-[0.18em] text-teal-700/80 uppercase"
          >
            {greeting}, {user?.name?.split(' ')[0] ?? 'creator'}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display mt-1 text-3xl font-medium tracking-tight text-ink sm:text-4xl md:text-5xl"
          >
            Today&apos;s publish pulse
          </motion.h1>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          <Link to="/app/posts">
            <Button variant="secondary">
              <PenSquare className="h-4 w-4" />
              Compose burst
            </Button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex-1 overflow-y-auto px-5 pt-6 pb-8 sm:px-7"
      >
        {/* Hero pulse band — asymmetric, not 4 KPI cards */}
        <motion.section
          variants={item}
          className="relative grid overflow-hidden rounded-[2rem] bg-ink text-white lg:grid-cols-[1.35fr_0.65fr]"
        >
          <div className="relative p-7 sm:p-9">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(20,184,166,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(232,93,76,0.2),transparent_50%)]" />
            <div className="relative">
              <div className="flex items-center gap-2 text-sm text-teal-200/80">
                <Radio className="h-4 w-4 animate-pulse" />
                Live reach · last 30 days
              </div>
              <p className="font-display mt-4 text-6xl leading-none font-medium tracking-tight sm:text-7xl md:text-8xl">
                {formatNumber(totalReach)}
              </p>
              <p className="mt-4 max-w-md text-sm text-white/55">
                Across {connected.length} connected networks · {published.length} published ·{' '}
                {scheduled.length} waiting in queue
              </p>
              <div className="mt-8 flex flex-wrap gap-6">
                {[
                  { label: 'Published', value: published.length },
                  { label: 'Queued', value: scheduled.length },
                  { label: 'Networks', value: connected.length },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl">{stat.value}</p>
                    <p className="text-xs tracking-wide text-white/40 uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative min-h-48 border-t border-white/10 lg:border-t-0 lg:border-l">
            <div className="absolute inset-0 p-4 opacity-90">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsSeries}>
                  <defs>
                    <linearGradient id="pulseReach" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c8f560" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#c8f560" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="reach"
                    stroke="#c8f560"
                    strokeWidth={2}
                    fill="url(#pulseReach)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute right-5 bottom-5 left-5 flex justify-between text-[11px] text-white/35">
              <span>Mon</span>
              <span>Sun</span>
            </div>
          </div>
        </motion.section>

        {/* Platform constellation strip */}
        <motion.section variants={item} className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg tracking-tight">Network constellation</h2>
            <Link to="/app/platforms" className="text-sm text-teal-800 hover:text-teal-600">
              Manage
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {platforms.map((platform, i) => (
              <motion.div
                key={platform.id}
                whileHover={{ y: -4 }}
                className={`min-w-[140px] rounded-[1.35rem] px-4 py-4 ${
                  platform.connected
                    ? 'bg-white/80 shadow-[0_10px_40px_-20px_rgba(7,17,31,0.35)]'
                    : 'border border-dashed border-ink/15 bg-transparent'
                }`}
              >
                <div
                  className="mb-3 h-1.5 w-8 rounded-full"
                  style={{
                    backgroundColor:
                      platform.color === '#000000' ||
                      platform.color === '#010101' ||
                      platform.color === '#101010'
                        ? '#14b8a6'
                        : platform.color,
                  }}
                />
                <p className="text-sm font-medium text-ink">{platform.name}</p>
                <p className="mt-1 text-xs text-ink/40">
                  {platform.connected ? formatNumber(platform.followers) : 'Offline'}
                </p>
                <p className="mt-3 text-[10px] tracking-[0.15em] text-ink/30 uppercase">
                  {String(i + 1).padStart(2, '0')}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          {/* Upcoming filmstrip */}
          <motion.section variants={item}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg tracking-tight">Next to go live</h2>
              <Link to="/app/calendar" className="inline-flex items-center gap-1 text-sm text-coral hover:opacity-80">
                Calendar <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {scheduled.slice(0, 4).map((post, i) => (
                <motion.div
                  key={post.id}
                  whileHover={{ x: 4 }}
                  className="relative overflow-hidden rounded-[1.35rem] bg-white/70 p-4 pl-5 backdrop-blur-sm"
                >
                  <span className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-teal-400 to-coral" />
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-xs text-ink/35">
                        Burst {String(i + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/80">
                        {post.content}
                      </p>
                    </div>
                    <StatusBadge status={post.status} />
                  </div>
                  <p className="mt-3 text-xs text-ink/40">
                    {post.scheduledAt ? formatDateTime(post.scheduledAt) : '—'} ·{' '}
                    {post.platforms.join(' · ')}
                  </p>
                </motion.div>
              ))}
              {scheduled.length === 0 ? (
                <p className="rounded-[1.35rem] border border-dashed border-ink/15 px-4 py-8 text-center text-sm text-ink/40">
                  Queue is empty — compose your next burst.
                </p>
              ) : null}
            </div>
          </motion.section>

          {/* Activity ribbon */}
          <motion.section variants={item}>
            <h2 className="font-display mb-4 text-lg tracking-tight">Activity ribbon</h2>
            <div className="relative space-y-0 rounded-[1.75rem] bg-ink p-2 text-white">
              {posts.slice(0, 5).map((post, i) => (
                <div
                  key={post.id}
                  className={`relative flex gap-4 px-4 py-4 ${
                    i !== 0 ? 'border-t border-white/8' : ''
                  }`}
                >
                  <div className="flex w-10 flex-col items-center">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-lime" />
                    {i < 4 ? <span className="mt-1 w-px flex-1 bg-white/10" /> : null}
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={post.status} onDark />
                      <span className="text-[11px] text-white/35">
                        {post.platforms.slice(0, 3).join(' · ')}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-white/75">{post.content}</p>
                    <p className="mt-2 text-xs text-white/30">
                      {formatNumber(post.engagement.reach)} reach
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </motion.div>
    </div>
  )
}
