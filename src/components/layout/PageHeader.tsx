import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="flex flex-wrap items-end justify-between gap-4 px-5 pt-6 pb-2 sm:px-7"
    >
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {subtitle ? <p className="mt-1.5 text-sm text-ink/50">{subtitle}</p> : null}
      </div>
      {action}
    </motion.div>
  )
}
