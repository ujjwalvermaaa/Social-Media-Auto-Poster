import type { PostStatus } from '@/types'
import { cn } from '@/lib/utils'

const light: Record<PostStatus, string> = {
  draft: 'bg-ink/8 text-ink/60',
  scheduled: 'bg-teal-500/15 text-teal-800',
  publishing: 'bg-amber-400/20 text-amber-900',
  published: 'bg-lime/50 text-ink',
  failed: 'bg-coral/15 text-coral',
}

const dark: Record<PostStatus, string> = {
  draft: 'bg-white/10 text-white/60',
  scheduled: 'bg-teal-400/20 text-teal-200',
  publishing: 'bg-amber-300/20 text-amber-100',
  published: 'bg-lime/25 text-lime',
  failed: 'bg-coral/25 text-coral',
}

const labels: Record<PostStatus, string> = {
  draft: 'Draft',
  scheduled: 'Scheduled',
  publishing: 'Publishing',
  published: 'Published',
  failed: 'Failed',
}

export function StatusBadge({ status, onDark }: { status: PostStatus; onDark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide',
        onDark ? dark[status] : light[status],
      )}
    >
      {labels[status]}
    </span>
  )
}
