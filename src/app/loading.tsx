export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface text-text">
      <div className="glass-panel px-6 py-5 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <p className="mt-4 text-sm font-semibold text-muted">Loading portfolio systems...</p>
      </div>
    </main>
  );
}
