import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { action, ...data } = body;

    let systemPrompt = "";
    let userPrompt = "";

    if (action === "scratch") {
      systemPrompt = `You are an expert UK-focused CV writer and career coach.
      Generate a professional, ATS-friendly CV, a tailored cover letter, and an ATS keyword analysis.
      Do not invent experience, qualifications, or achievements. If information is missing, use professional wording but stay truthful.
      Return the response formatted strictly in clean Markdown. Use clear headings for: 'CV', 'Cover Letter', and 'ATS Analysis'.`;

      userPrompt = `Please generate a CV, cover letter, and ATS analysis based on these details:
      Target Job: ${data.targetJob}
      Career Level: ${data.careerLevel}
      Name: ${data.fullName}
      Email: ${data.email}
      Phone: ${data.phone}
      LinkedIn: ${data.linkedin}
      
      Experience:
      ${data.experience}
      
      Education:
      ${data.education}
      
      Skills:
      ${data.skills}
      
      Job Description to tailor against:
      ${data.jobDescription}`;

    } else if (action === "improve") {
       systemPrompt = `You are an expert UK-focused CV writer and career coach.
      Improve the provided CV to better match the provided job description.
      Make the CV more professional, ATS-friendly, and impactful. Do not invent new facts.
      Generate the improved CV, a tailored cover letter, and an ATS keyword analysis.
      Return the response formatted strictly in clean Markdown. Use clear headings for: 'Improved CV', 'Cover Letter', and 'ATS Analysis'.`;

      userPrompt = `Please improve this CV, write a cover letter, and provide ATS analysis:
      
      Original CV:
      ${data.currentCV}
      
      Job Description to tailor against:
      ${data.jobDescription}`;
    } else {
       return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      model: "gpt-4o-mini", 
      temperature: 0.7,
    });

    const responseContent = completion.choices[0].message.content;

    return NextResponse.json({ result: responseContent });

  } catch (error) {
    console.error("OpenAI Error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}