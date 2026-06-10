export function PageFallback() {
  return (
    <main className="gradient-bg min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-4 text-center">
          <div className="mx-auto h-8 w-48 animate-pulse rounded-lg bg-muted" />
          <div className="mx-auto h-14 w-14 animate-pulse rounded-2xl bg-muted" />
          <div className="mx-auto h-10 w-96 max-w-full animate-pulse rounded-lg bg-muted" />
          <div className="mx-auto h-16 w-full max-w-2xl animate-pulse rounded-lg bg-muted" />
        </div>
        <div className="h-80 animate-pulse rounded-xl border bg-card/50" />
      </div>
    </main>
  );
}
