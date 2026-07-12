import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05070F] text-white">

      <h1 className="text-7xl font-bold">
        404
      </h1>

      <p className="mt-3 text-zinc-400">
        The page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-xl bg-indigo-600 px-6 py-3 hover:bg-indigo-700"
      >
        Back to Dashboard
      </Link>

    </div>
  );
}