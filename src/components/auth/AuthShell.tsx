import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function AuthShell({
  children,
  title,
  subtitle,
  footer,
}: {
  children: ReactNode
  title: string
  subtitle: string
  footer: ReactNode
}) {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/assets/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-ink/55" />
      <div className="absolute inset-0 aurora-mesh opacity-70 mix-blend-soft-light" />

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hidden flex-col justify-between p-10 lg:flex xl:p-16"
        >
          <Link to="/" className="font-display text-sm tracking-[0.2em] text-white/70 uppercase">
            Auto-Poster
          </Link>
          <div className="max-w-md">
            <p className="mb-4 text-sm text-teal-300">Social publishing, rewritten</p>
            <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight xl:text-6xl">
              One schedule.
              <br />
              <span className="text-lime">Every network.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/65">
              Sign in to orchestrate drafts, bursts, and automations without the copy-paste grind.
            </p>
          </div>
          <p className="text-xs text-white/40">Spacegrey · Social Media Auto-Poster</p>
        </motion.div>

        <div className="flex items-center justify-center p-5 sm:p-8">
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-strong w-full max-w-md rounded-[2rem] p-7 sm:p-9"
          >
            <div className="mb-8 lg:hidden">
              <Link to="/" className="font-display text-xs tracking-[0.2em] text-white/60 uppercase">
                Auto-Poster
              </Link>
            </div>
            <h2 className="font-display text-3xl font-medium tracking-tight">{title}</h2>
            <p className="mt-2 text-sm text-white/60">{subtitle}</p>
            <div className="mt-8">{children}</div>
            <div className="mt-7 text-sm text-white/55">{footer}</div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
