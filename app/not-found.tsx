import Link from "next/link";
import { buttonClasses } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-grid px-6">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm text-signal">ERR 404</p>
        <h1 className="mt-3 font-display text-5xl font-bold text-fg">Route not found</h1>
        <p className="mt-4 font-mono text-sm text-muted">
          <span className="text-dim">$</span> cd ./this-page <br />
          <span className="text-danger">no such file or directory</span>
        </p>
        <Link href="/" className={buttonClasses("primary", "mt-8")}>
          Return home
        </Link>
      </div>
    </main>
  );
}
