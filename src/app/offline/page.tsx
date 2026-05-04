import Link from "next/link";

export default function Offline() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <div className="font-display text-3xl text-ram-sand">You&apos;re offline</div>
      <p className="mt-2 text-sm text-ram-sand/70">
        MASIR keeps your boarding pass and trip details available even without a connection.
      </p>
      <Link
        href="/home"
        className="mt-5 rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-sm hover:bg-white/14"
      >
        Try again
      </Link>
    </div>
  );
}
