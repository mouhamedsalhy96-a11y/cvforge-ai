"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function CVBuilderForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedin: "",
    targetJob: "",
    careerLevel: "Mid level",
    experience: "",
    education: "",
    skills: "",
    jobDescription: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "scratch", ...formData }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data.result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (result) {
      const blob = new Blob([result], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${formData.fullName.replace(/\s+/g, "_")}_CV_Materials.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (result) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Your AI-Generated Materials</h2>
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 transition-colors hover:bg-slate-50"
            >
              {copied ? "Copied! ✓" : "Copy Text"}
            </button>
            <button
              onClick={handleDownload}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Download .txt
            </button>
          </div>
        </div>

        <div className="prose prose-slate max-w-none rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 sm:p-8">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>

        <button
          onClick={() => setResult(null)}
          className="mt-8 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← Start Over
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 text-left">
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800 ring-1 ring-inset ring-red-600/20">
          {error}
        </div>
      )}

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">1. Personal Details</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. John Doe" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. john@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Phone</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. +44 7123 456789" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">LinkedIn URL</label>
            <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="https://linkedin.com/in/..." />
          </div>
        </div>
      </div>

      <hr className="border-slate-200" />

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">2. Professional Background</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Target Job Title</label>
            <input type="text" name="targetJob" value={formData.targetJob} onChange={handleChange} required className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. Full Stack Developer" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Career Level</label>
            <select name="careerLevel" value={formData.careerLevel} onChange={handleChange} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option value="Student">Student</option>
              <option value="Graduate">Graduate</option>
              <option value="Entry level">Entry level</option>
              <option value="Mid level">Mid level</option>
              <option value="Senior">Senior</option>
              <option value="Career changer">Career changer</option>
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Work Experience</label>
            <textarea name="experience" value={formData.experience} onChange={handleChange} required rows={4} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="List your job titles, companies, dates, and main achievements..."></textarea>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Education</label>
            <textarea name="education" value={formData.education} onChange={handleChange} required rows={2} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. BSc Computer Science..."></textarea>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Key Skills</label>
            <textarea name="skills" value={formData.skills} onChange={handleChange} required rows={2} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. React, Next.js, Team Leadership..."></textarea>
          </div>
        </div>
      </div>

      <hr className="border-slate-200" />

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">3. Target Job Description</h2>
        <textarea name="jobDescription" value={formData.jobDescription} onChange={handleChange} required rows={6} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Paste the full job description here..."></textarea>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? (
          <>
            <svg className="mr-3 h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating CV & Cover Letter...
          </>
        ) : (
          "Generate Tailored CV & Cover Letter"
        )}
      </button>
    </form>
  );
}