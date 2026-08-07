import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { analyticsSeries, platformBreakdown } from '@/data/demo'
import { formatNumber } from '@/lib/utils'
import { usePostStore } from '@/store/usePostStore'

const COLORS = ['#0ea5e9', '#6366f1', '#10b981', '#f59e0b', '#ef4444']

export default function Analytics() {
  const { posts } = usePostStore()
  const published = posts.filter((p) => p.status === 'published')
  const likes = published.reduce((s, p) => s + p.engagement.likes, 0)
  const comments = published.reduce((s, p) => s + p.engagement.comments, 0)
  const shares = published.reduce((s, p) => s + p.engagement.shares, 0)
  const reach = published.reduce((s, p) => s + p.engagement.reach, 0)

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader title="Analytics" subtitle="Performance across connected social channels" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Reach', value: formatNumber(reach) },
            { label: 'Likes', value: formatNumber(likes) },
            { label: 'Comments', value: formatNumber(comments) },
            { label: 'Shares', value: formatNumber(shares) },
          ].map((item) => (
            <Card key={item.label}>
              <CardContent className="p-5">
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Weekly posting volume</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="posts" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Engagement mix</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={platformBreakdown} dataKey="value" nameKey="name" outerRadius={90}>
                    {platformBreakdown.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
