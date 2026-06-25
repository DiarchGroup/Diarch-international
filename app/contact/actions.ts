"use server";

import { Resend } from "resend";

export type EnquiryState = {
  ok: boolean;
  message: string;
};

export async function sendEnquiry(
  _prevState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, message: "Email service not configured." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const enquiry = String(formData.get("enquiry") ?? "").trim();

  if (!name || !email || !enquiry) {
    return { ok: false, message: "Please fill in name, email and your enquiry." };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "info@diarchinternational.com",
    replyTo: email,
    subject: `New enquiry from ${name}`,
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company || "—"}</p>
      <p><strong>Enquiry:</strong></p>
      <p>${enquiry}</p>
    `,
  });

  if (error) {
    return { ok: false, message: "Could not send. Please try again." };
  }

  return { ok: true, message: "Thanks — we'll be in touch." };
}
