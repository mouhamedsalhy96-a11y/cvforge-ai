import Link from "next/link";
import CVBuilderForm from "@/components/CVBuilderForm";

export default function BuilderPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
          ← Back home
        </Link>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
            CV Builder
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Build your CV from scratch
          </h1>

          <p className="mt-4 mb-10 max-w-2xl text-slate-600">
            Fill in your details, paste the job description, and our AI will
            generate a tailored CV, a cover letter, and ATS improvement tips.
          </p>

          {/* This is where our new client component renders */}
          <CVBuilderForm />
          
        </div>
      </div>
    </main>
  );
}