"use client";

import { LostRider } from "@/components/art/small-scenes";

/** For a page that broke while it was being drawn. */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-4 py-24 text-center">
      <LostRider />
      <div>
        <h1 className="font-stencil text-4xl font-bold tracking-wide">The rotors jammed</h1>
        <p className="mt-3 font-serif text-lg leading-relaxed text-room-ink/85">
          Something broke on this page. Trying again often frees it.
        </p>
      </div>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-room-ink px-5 py-2.5 text-sm font-semibold text-room"
      >
        Try again
      </button>
    </main>
  );
}
