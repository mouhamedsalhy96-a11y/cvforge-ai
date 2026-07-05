# 🚀 CVForge AI

**Build a job-ready CV in minutes with AI.**

CVForge AI is a modern web application that leverages OpenAI's GPT-4o-mini to help job seekers create perfectly tailored CVs, cover letters, and ATS keyword analyses. Whether you are starting from scratch or improving an existing resume, CVForge AI optimizes your materials for your target job description.

![CVForge AI Preview](https://via.placeholder.com/800x400?text=CVForge+AI+-+Next.js+%2B+OpenAI) ## ✨ Features

- **Generate from Scratch:** Fill out a structured form with your background and target job description to get a complete, tailored CV and Cover Letter.
- **Improve Existing CV:** Paste your current, unformatted CV text and a target job description, and the AI will rewrite and optimize it.
- **ATS Keyword Analysis:** Every generation includes an analysis of ATS (Applicant Tracking System) keywords to ensure your CV gets past automated filters.
- **One-Click Export:** Easily copy the generated Markdown or download it directly as a `.txt` file.
- **Fully Responsive UI:** Built with Tailwind CSS for a seamless experience on desktop and mobile.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Markdown Rendering:** `react-markdown` & `@tailwindcss/typography`
- **AI Integration:** [OpenAI API](https://openai.com/api/) (GPT-4o-mini)
- **Deployment:** [Vercel](https://vercel.com/)

## 💻 Getting Started (Local Development)

Follow these steps to run the project locally.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- An OpenAI API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/cvforge-ai.git](https://github.com/your-username/cvforge-ai.git)
   cd cvforge-ai

   Install dependencies
    npm install

   Set up environment variables
    Create a .env.local file in the root directory and add your OpenAI API key:
    OPENAI_API_KEY=your_openai_api_key_here

    Run the development server
        npm run dev

    Open the app
        Navigate to http://localhost:3000 in your browser.