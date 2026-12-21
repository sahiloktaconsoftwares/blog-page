
import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f9fd] px-5 py-16">
      <div className="mx-auto max-w-xl text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#3197ce]/10 text-[#3197ce]">
          <SearchX size={38} />
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-[#3197ce]">
          Page Not Found
        </p>

        <h1 className="mt-4 text-7xl font-bold tracking-tight text-[#14283d] sm:text-8xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-semibold text-[#14283d]">
          Oops! This page has gone missing.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
          The page you are looking for may have been moved,
          deleted, or the link might be incorrect.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#3197ce] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ce31a4]"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#14283d] transition hover:border-[#3197ce] hover:text-[#3197ce]"
          >
            <ArrowLeft size={17} />
            Explore Insights
          </Link>
        </div>

        <p className="mt-14 text-sm text-slate-400">
          © {new Date().getFullYear()} Oktacon. All rights reserved.
        </p>

      </div>
    </main>
  );
}
