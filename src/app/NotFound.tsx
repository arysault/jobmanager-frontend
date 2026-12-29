import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p>
        <Link className="underline" to="/">
          Back to home
        </Link>
      </p>
    </section>
  )
}
