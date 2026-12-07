import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const FROM = `${process.env.RESEND_FROM_NAME || "Nano Signs"} <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`;
const ADMIN_EMAIL = "citylightsign@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const fullName = String(formData.get("fullName") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const position = String(formData.get("position") || "").trim();
    const languages = String(formData.get("languages") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const b2bYears = String(formData.get("b2bYears") || "").trim();
    const signageExperience = String(formData.get("signageExperience") || "").trim();
    const southFloridaContacts = String(formData.get("southFloridaContacts") || "").trim();
    const experience = String(formData.get("experience") || "").trim();
    const resumeFile = formData.get("resume") as File | null;

    if (!fullName || !phone || !email || !position) {
      return NextResponse.json(
        { error: "Missing required fields: fullName, phone, email, and position are required." },
        { status: 400 }
      );
    }

    const attachments: { filename: string; content: Buffer }[] = [];
    if (resumeFile && resumeFile.size > 0) {
      if (resumeFile.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Resume file size exceeds 5MB limit." },
          { status: 400 }
        );
      }
      const arrayBuffer = await resumeFile.arrayBuffer();
      attachments.push({
        filename: resumeFile.name || "resume.pdf",
        content: Buffer.from(arrayBuffer),
      });
    }

    if (!resend) {
      console.warn("Careers API: Resend client not initialized. Missing RESEND_API_KEY.");
      return NextResponse.json({ success: true, warning: "Email service not configured." });
    }

    await resend.emails.send({
      from: FROM,
      to: [ADMIN_EMAIL],
      replyTo: email,
      subject: `💼 New Career Application: ${position} — ${fullName}`,
      attachments,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f1f5f9; padding: 32px; border-radius: 12px;">
          <h1 style="color: #ff2d78; font-size: 24px; margin: 0 0 8px;">NANO SIGNS — CAREERS</h1>
          <p style="color: #94a3b8; margin: 0 0 24px;">New applicant submission</p>
          <div style="background: #1e293b; border-radius: 10px; padding: 20px; line-height: 1.6;">
            <p><strong>Position:</strong> ${position}</p>
            <p><strong>Full Name:</strong> ${fullName}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Languages:</strong> ${languages || "Not specified"}</p>
            <p><strong>City / Area:</strong> ${city || "Not specified"}</p>
            <p><strong>B2B Sales Experience:</strong> ${b2bYears || "Not specified"}</p>
            <p><strong>Signage / Printing / Advertising Exp:</strong> ${signageExperience || "Not specified"}</p>
            <p><strong>South Florida Business Contacts:</strong> ${southFloridaContacts || "Not specified"}</p>
            <p><strong>Experience / Notes:</strong><br/>${(experience || "N/A").replace(/\n/g, "<br/>")}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Careers API error:", err);
    return NextResponse.json(
      { error: "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}
