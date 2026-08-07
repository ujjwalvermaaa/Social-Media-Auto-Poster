import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatNumber } from '@/lib/utils'
import { usePostStore } from '@/store/usePostStore'

export default function Platforms() {
  const { platforms, togglePlatform } = usePostStore()

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader
        title="Platforms"
        subtitle="Connect social accounts and manage publishing destinations"
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {platforms.map((platform) => (
            <Card key={platform.id}>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{platform.name}</h3>
                    <p className="text-sm text-slate-500">{platform.handle}</p>
                  </div>
                  <Badge variant={platform.connected ? 'success' : 'default'}>
                    {platform.connected ? 'Connected' : 'Not connected'}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600">
                  {platform.connected
                    ? `${formatNumber(platform.followers)} followers`
                    : 'Connect to start publishing'}
                </p>
                <Button
                  variant={platform.connected ? 'outline' : 'default'}
                  className="w-full"
                  onClick={() => togglePlatform(platform.id)}
                >
                  {platform.connected ? 'Disconnect' : 'Connect'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
