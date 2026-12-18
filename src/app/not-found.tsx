import Link from "next/link";
import { CallLink } from "@/components/CallLink";

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 text-5xl">This page has sailed</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">
        The page you were looking for doesn&apos;t exist. Head back home, or call us and we&apos;ll help directly.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn-outline">
          Back to home
        </Link>
        <CallLink location="not_found" className="btn-primary" />
      </div>
    </section>
  );
}
