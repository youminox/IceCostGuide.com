import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-slate-600">
        The requested commercial ice guide or comparison could not be found.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="btn-primary text-sm">
          Back to Home
        </Link>
        <Link
          href="/calculator/"
          className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100"
        >
          Open Ice ROI Calculator
        </Link>
      </div>
    </div>
  );
}
