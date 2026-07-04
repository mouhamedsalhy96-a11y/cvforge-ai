import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-8 text-center sm:py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <span className="font-semibold text-slate-900">CVForge AI</span>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} CVForge AI. Built for the modern job market.
          </p>
          <div className="flex gap-4">
            <Link href="/builder" className="text-sm font-medium text-slate-600 hover:text-blue-600">Builder</Link>
            <Link href="/improve" className="text-sm font-medium text-slate-600 hover:text-blue-600">Improve CV</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}