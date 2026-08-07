import { Film, Image as ImageIcon } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { formatDate } from '@/lib/utils'
import { usePostStore } from '@/store/usePostStore'

export default function Media() {
  const { media } = usePostStore()

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader title="Media library" subtitle="Assets ready to attach to upcoming posts" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {media.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative aspect-video bg-slate-100">
                {item.type === 'video' ? (
                  <video src={item.url} className="h-full w-full object-cover" muted />
                ) : (
                  <img src={item.url} alt={item.name} className="h-full w-full object-cover" />
                )}
              </div>
              <CardContent className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-slate-900">{item.name}</p>
                  <Badge>
                    {item.type === 'video' ? (
                      <Film className="mr-1 h-3 w-3" />
                    ) : (
                      <ImageIcon className="mr-1 h-3 w-3" />
                    )}
                    {item.type}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500">
                  {item.size} · {formatDate(item.uploadedAt)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
