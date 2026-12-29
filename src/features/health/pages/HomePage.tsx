import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { HealthCard } from '../components/HealthCard'
import { useHealth } from '../hooks/useHealth'

function HomeContent() {
  const { data, isPending, isError, error, refetch, isFetching } = useHealth()

  if (isPending) {
    return (
      <Card role="status" aria-live="polite">
        <CardContent>Checking API status…</CardContent>
      </Card>
    )
  }

  if (isError) {
    return (
      <Card role="alert" className="border-destructive/50">
        <CardHeader>
          <CardTitle>Could not reach the API</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-start gap-3 text-destructive">
          <p>{error.message}</p>
          <Button onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Retry'}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return <HealthCard health={data} />
}

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Jobs Manager</h1>
      <HomeContent />
    </section>
  )
}
