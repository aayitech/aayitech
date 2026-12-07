import { NextResponse } from "next/server";
import { Resend } from "resend";

const allowedServices = new Set([
  "HubSpot CRM Automation",
  "GoHighLevel Automation",
  "n8n Workflow Automation",
  "CRM Audit & Optimization",
  "CRM API Integration",
  "Next.js Website or Portal",
  "Workflow Strategy",
  "Other",
]);

const requestHistory = new Map<string, number[]>();
const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMaximum = 5;

function readString(value: unknown, maximumLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maximumLength);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

function exceedsRateLimit(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const address = forwardedFor?.split(",")[0]?.trim();
  if (!address) return false;

  const now = Date.now();
  const recent = (requestHistory.get(address) ?? []).filter(
    (timestamp) => now - timestamp < rateLimitWindowMs,
  );
  recent.push(now);
  requestHistory.set(address, recent);
  return recent.length > rateLimitMaximum;
}

export async function POST(request: Request) {
  if (exceedsRateLimit(request)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  try {
    const rawBody: unknown = await request.json();
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { success: false, message: "Please submit a valid project brief." },
        { status: 400 },
      );
    }

    const body = rawBody as Record<string, unknown>;
    const website = readString(body.website, 200);

    // A populated hidden field indicates automated spam. Return a neutral
    // response so the endpoint does not teach bots how it filters requests.
    if (website) {
      return NextResponse.json({ success: true, message: "Message received." });
    }

    const name = readString(body.name, 100);
    const email = readString(body.email, 254).toLowerCase();
    const company = readString(body.company, 120);
    const service = readString(body.service, 100);
    const message = readString(body.message, 4000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Please complete your name, email, and project details." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (service && !allowedServices.has(service)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid service." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    if (!apiKey || !contactEmail) {
      console.error("Contact form email configuration is incomplete.");
      return NextResponse.json(
        {
          success: false,
          message: "The contact form is temporarily unavailable. Please email ambreen@aayitech.com.",
        },
        { status: 503 },
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || "Not provided");
    const safeService = escapeHtml(service || "Not selected");
    const safeMessage = escapeHtml(message);
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "AAYI TECH <onboarding@resend.dev>",
      to: contactEmail,
      replyTo: email,
      subject: `New project inquiry from ${name.replace(/[\r\n]/g, " ")}`,
      text: [
        "New AAYI TECH project inquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Service: ${service || "Not selected"}`,
        "",
        "Project details:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;padding:32px;background:#f4f3ee;color:#17352e">
          <div style="max-width:680px;margin:auto;background:#fff;padding:36px;border:1px solid #ddd7cb;border-radius:12px">
            <h2 style="margin:0 0 24px;font-size:24px;color:#17352e">New AAYI TECH project inquiry</h2>
            <p><strong>Name</strong><br>${safeName}</p>
            <p><strong>Email</strong><br>${safeEmail}</p>
            <p><strong>Company</strong><br>${safeCompany}</p>
            <p><strong>Service</strong><br>${safeService}</p>
            <p><strong>Project details</strong></p>
            <div style="white-space:pre-wrap;padding:18px;background:#f4f3ee;border-radius:8px">${safeMessage}</div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Contact email provider returned an error.");
      return NextResponse.json(
        { success: false, message: "Unable to send your message. Please email ambreen@aayitech.com." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true, message: "Message sent successfully." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to process your message. Please try again." },
      { status: 400 },
    );
  }
}
