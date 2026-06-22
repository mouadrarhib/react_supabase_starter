/**
 * HomePage — lives at the root route ("/").
 * Replace this with your real landing/dashboard content.
 *
 * Pattern to follow:
 *   1. Call your React Query hooks to load data
 *   2. Compose domain components to display it
 *   3. Keep page files thin — no business logic here
 */
export function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl text-text">Welcome.</h1>
        <p className="mt-1 text-sm text-text-muted">
          Start building your app here.
        </p>
      </div>
    </div>
  )
}
