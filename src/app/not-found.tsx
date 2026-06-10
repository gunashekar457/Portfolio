import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface px-4 text-text">
      <section className="glass-panel max-w-lg p-8 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-black">Level Not Found</h1>
        <p className="mt-4 text-muted">
          This route is outside the current build. Return to the main portfolio.
        </p>
        <Link className="btn-primary mt-6" href="/">
          <Home size={18} aria-hidden />
          Home
        </Link>
      </section>
    </main>
  );
}
