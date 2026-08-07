import { useMemo, useState, type FormEvent } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input, Label, Textarea } from '@/components/ui/input'
import { formatDateTime, formatNumber } from '@/lib/utils'
import { usePostStore } from '@/store/usePostStore'
import type { PlatformId, PostStatus } from '@/types'

const filters: Array<PostStatus | 'all'> = ['all', 'draft', 'scheduled', 'publishing', 'published', 'failed']

export default function Posts() {
  const { posts, platforms, addPost, updatePostStatus, deletePost } = usePostStore()
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const [content, setContent] = useState('')
  const [selected, setSelected] = useState<PlatformId[]>(['twitter', 'linkedin'])
  const [scheduledAt, setScheduledAt] = useState('')

  const visible = useMemo(
    () => (filter === 'all' ? posts : posts.filter((p) => p.status === filter)),
    [filter, posts],
  )

  const togglePlatform = (id: PlatformId) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const onCreate = (e: FormEvent) => {
    e.preventDefault()
    if (!content.trim() || selected.length === 0) return
    addPost({
      content: content.trim(),
      platforms: selected,
      status: scheduledAt ? 'scheduled' : 'draft',
      scheduledAt: scheduledAt ? new Date(scheduledAt).toISOString() : null,
    })
    setContent('')
    setScheduledAt('')
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader title="Posts" subtitle="Create, schedule, and manage multi-platform content" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-1">
            <CardContent className="p-5">
              <h2 className="mb-4 text-base font-semibold text-slate-900">Compose</h2>
              <form onSubmit={onCreate} className="space-y-4">
                <div>
                  <Label>Caption</Label>
                  <Textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write once, publish everywhere…"
                  />
                </div>
                <div>
                  <Label>Platforms</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {platforms.map((platform) => {
                      const active = selected.includes(platform.id)
                      return (
                        <button
                          key={platform.id}
                          type="button"
                          onClick={() => togglePlatform(platform.id)}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                            active
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {platform.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div>
                  <Label>Schedule (optional)</Label>
                  <Input
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full">
                  {scheduledAt ? 'Schedule post' : 'Save draft'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-4 xl:col-span-2">
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize ${
                    filter === item ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {visible.map((post) => (
              <Card key={post.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={post.status} />
                    {post.platforms.map((p) => (
                      <Badge key={p}>{p}</Badge>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">{post.content}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                    <span>
                      {post.scheduledAt
                        ? `Scheduled ${formatDateTime(post.scheduledAt)}`
                        : post.publishedAt
                          ? `Published ${formatDateTime(post.publishedAt)}`
                          : `Created ${formatDateTime(post.createdAt)}`}
                    </span>
                    <span>
                      {formatNumber(post.engagement.likes)} likes · {formatNumber(post.engagement.reach)}{' '}
                      reach
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.status === 'draft' ? (
                      <Button size="sm" onClick={() => updatePostStatus(post.id, 'scheduled')}>
                        Mark scheduled
                      </Button>
                    ) : null}
                    {post.status === 'scheduled' ? (
                      <Button size="sm" onClick={() => updatePostStatus(post.id, 'published')}>
                        Publish now
                      </Button>
                    ) : null}
                    {post.status === 'failed' ? (
                      <Button size="sm" onClick={() => updatePostStatus(post.id, 'scheduled')}>
                        Retry
                      </Button>
                    ) : null}
                    <Button size="sm" variant="ghost" onClick={() => deletePost(post.id)}>
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
