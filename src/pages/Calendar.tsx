import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDateTime } from '@/lib/utils'
import { usePostStore } from '@/store/usePostStore'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function CalendarPage() {
  const { posts } = usePostStore()
  const scheduled = posts.filter((p) => p.scheduledAt)

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader title="Calendar" subtitle="See what goes live across the week" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-7">
          {days.map((day, index) => {
            const dayPosts = scheduled.filter((p) => {
              if (!p.scheduledAt) return false
              const d = new Date(p.scheduledAt).getDay()
              const mapped = d === 0 ? 6 : d - 1
              return mapped === index
            })
            return (
              <Card key={day} className="min-h-36">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-slate-500">{day}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {dayPosts.length === 0 ? (
                    <p className="text-xs text-slate-300">—</p>
                  ) : (
                    dayPosts.map((post) => (
                      <div key={post.id} className="rounded-lg bg-sky-50 p-2 text-xs text-sky-800">
                        <p className="line-clamp-3 font-medium">{post.content}</p>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Scheduled queue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {scheduled.map((post) => (
              <div
                key={post.id}
                className="flex flex-col gap-2 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="mb-2">
                    <StatusBadge status={post.status} />
                  </div>
                  <p className="text-sm text-slate-700">{post.content}</p>
                </div>
                <p className="shrink-0 text-sm text-slate-500">
                  {post.scheduledAt ? formatDateTime(post.scheduledAt) : '—'}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
