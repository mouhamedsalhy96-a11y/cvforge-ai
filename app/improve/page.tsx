import Link from "next/link";
import ImproveCVForm from "@/components/ImproveCVForm";

export default function ImprovePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-medium text-purple-600 transition-colors hover:text-purple-800">
          ← Back home
        </Link>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-purple-600">
            Improve CV
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Improve your existing CV
          </h1>

          <p className="mb-10 mt-4 max-w-2xl text-slate-600">
            Paste your current CV and the job description. The AI will rewrite
            your CV for the role, create a cover letter, and show missing ATS
            keywords.
          </p>

          <ImproveCVForm />
        </div>
      </div>
    </main>
  );
}