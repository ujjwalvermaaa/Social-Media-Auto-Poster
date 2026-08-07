import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'
import { useAuthStore } from '@/store/useAuthStore'

export default function Settings() {
  const { user } = useAuthStore()

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PageHeader title="Settings" subtitle="Workspace preferences and account details" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-2xl space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input defaultValue={user?.name} />
              </div>
              <div>
                <Label>Email</Label>
                <Input defaultValue={user?.email} />
              </div>
              <div>
                <Label>Role</Label>
                <Input defaultValue={user?.role} readOnly />
              </div>
              <Button>Save changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Publishing defaults</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Default timezone</Label>
                <Input defaultValue="Asia/Kolkata (IST)" />
              </div>
              <div>
                <Label>Approval workflow</Label>
                <Input defaultValue="Single approver" />
              </div>
              <Button variant="outline">Update defaults</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
