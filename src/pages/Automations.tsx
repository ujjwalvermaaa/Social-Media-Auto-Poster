import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { usePostStore } from '@/store/usePostStore'

export default function Automations() {
  const { automations, toggleAutomation } = usePostStore()

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader
        title="Automations"
        subtitle="Rules that draft, retry, and publish without manual work"
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-4">
          {automations.map((automation) => (
            <Card key={automation.id}>
              <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{automation.name}</h3>
                    <Badge variant={automation.active ? 'success' : 'default'}>
                      {automation.active ? 'Active' : 'Paused'}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium text-slate-800">When</span> {automation.trigger}
                  </p>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium text-slate-800">Then</span> {automation.action}
                  </p>
                  <p className="text-xs text-slate-400">
                    {automation.platforms.join(' · ')} · {automation.runs} runs
                  </p>
                </div>
                <Button
                  variant={automation.active ? 'outline' : 'default'}
                  onClick={() => toggleAutomation(automation.id)}
                >
                  {automation.active ? 'Pause' : 'Activate'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
