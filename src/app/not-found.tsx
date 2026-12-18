import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <h1 className="mb-4 text-4xl font-semibold">Page not found</h1>
      <p className="mb-6 max-w-md text-muted-foreground">
        That address is not a page on the Classy Endeavors site. Try the menu, or go back to the homepage.
      </p>
      <Link href="/" className="text-primary underline underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}
