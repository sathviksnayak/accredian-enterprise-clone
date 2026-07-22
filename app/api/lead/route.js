import { NextResponse } from "next/server";

// In-memory store — resets on server restart / cold start.
// Mock persistence layer for the assignment; swap with a real DB in production.
// Since this is a single-form demo (no auth, no multiple users), we just keep
// the most recent submission instead of an array keyed by id.
let currentLead = null;

function validate({ name, email, company }) {
  if (!name || !email || !company) {
    return "Name, email, and company are required.";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return "Please provide a valid email address.";
  }
  return null;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const validationError = validate(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const { name, email, company, teamSize, message } = body;
    currentLead = {
      name,
      email,
      company,
      teamSize: teamSize || null,
      message: message || null,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    return NextResponse.json({ success: true, lead: currentLead }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Unable to process request." }, { status: 500 });
  }
}

export async function GET() {
  if (!currentLead) {
    return NextResponse.json({ error: "No submission yet." }, { status: 404 });
  }
  return NextResponse.json({ lead: currentLead });
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const validationError = validate(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    if (!currentLead) {
      return NextResponse.json({ error: "No submission to update." }, { status: 404 });
    }

    const { name, email, company, teamSize, message } = body;
    currentLead = {
      ...currentLead,
      name,
      email,
      company,
      teamSize: teamSize || null,
      message: message || null,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, lead: currentLead });
  } catch (err) {
    return NextResponse.json({ error: "Unable to process request." }, { status: 500 });
  }
}