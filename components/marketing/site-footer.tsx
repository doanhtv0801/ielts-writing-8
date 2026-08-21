import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row lg:px-8">
        <p>&copy; {new Date().getFullYear()} IELTS Writing 8.0. AI band estimates are not official IELTS scores.</p>
        <div className="flex items-center gap-4">
          <Link href="/login" className="hover:text-foreground">
            Sign In
          </Link>
          <Link href="/signup" className="hover:text-foreground">
            Sign Up
          </Link>
        </div>
      </div>
    </footer>
  );
}
