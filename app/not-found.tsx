
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-[#A66A43]">
          Kshetra Consulting
        </p>

        <h1 className="text-8xl font-semibold tracking-tight mt-8 text-[#263B32]">
          404
        </h1>

        <h2 className="text-3xl font-medium mt-5">
          This page could not be found.
        </h2>

        <p className="text-[#62675F] leading-7 mt-5">
          The page may have moved or the address may be incorrect.
          Return to the homepage to continue exploring.
        </p>

        <Link
          href="/"
          className="inline-block mt-8 bg-[#263B32] text-white px-7 py-3 rounded-full text-sm"
        >
          Back to homepage ↗
        </Link>
      </div>
    </main>
  );
}
