import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">
            404
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
          >
            Back to AI Room Design Pro
          </Link>
        </main>
      </body>
    </html>
  );
}
