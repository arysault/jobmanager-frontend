import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { HealthRead } from '../api/health'
import { StatusBadge } from './StatusBadge'

export function HealthCard({ health }: { health: HealthRead }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>API status</CardTitle>
        <CardDescription>Health of the Jobs Manager API</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 text-sm">
          <dt className="text-muted-foreground">Status</dt>
          <dd>
            <StatusBadge value={health.status} />
          </dd>
          <dt className="text-muted-foreground">Database</dt>
          <dd>
            <StatusBadge value={health.database} />
          </dd>
          <dt className="text-muted-foreground">Version</dt>
          <dd className="font-mono">{health.version}</dd>
        </dl>
      </CardContent>
    </Card>
  )
}
