import Link from "next/link";
import { FileText, Sparkles, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full px-6 py-20 text-center sm:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="mx-auto mb-6 inline-flex rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 ring-1 ring-inset ring-blue-600/20">
            Powered by GPT-4o
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Build a job-ready CV in <span className="text-blue-600">minutes</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl">
            Create a tailored CV and cover letter from scratch, or let our AI improve your existing CV to perfectly match any job description.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/builder"
              className="rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Build CV from scratch
            </Link>
            <Link
              href="/improve"
              className="rounded-xl bg-white px-8 py-4 font-bold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 transition-colors hover:bg-slate-50"
            >
              Improve existing CV
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why use CVForge AI?</h2>
            <p className="mt-4 text-lg text-slate-600">Everything you need to land the interview.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Target size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Job Tailored</h3>
              <p className="text-slate-600">Paste the job description and watch the AI highlight your most relevant experience.</p>
            </div>
            
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                <Sparkles size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Cover Letters</h3>
              <p className="text-slate-600">Instantly generate a matching cover letter that sounds professional and confident.</p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <Zap size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">ATS Optimized</h3>
              <p className="text-slate-600">Get keyword analysis to ensure your CV passes through automated screening systems.</p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                <FileText size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Easy Export</h3>
              <p className="text-slate-600">One-click copy or download your materials in clean, professional text format.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}