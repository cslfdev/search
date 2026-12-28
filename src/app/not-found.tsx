import type { Metadata } from "next";
import Link from "next/link";

import { Wordmark } from "@/components/Wordmark";
import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[42rem] flex-col items-center px-5 pt-[clamp(5rem,22vh,14rem)] pb-16">
      <Link href="/" aria-label={`${APP_NAME} home`}>
        <Wordmark size="large" />
      </Link>
      <h1 className="mt-10 text-center text-2xl font-semibold">Page not found</h1>
      <p data-pen="pink" className="mt-6">
        <Link href="/" className="pen-button">
          Go to search
        </Link>
      </p>
    </main>
  );
}
