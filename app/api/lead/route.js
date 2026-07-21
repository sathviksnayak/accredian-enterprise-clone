import { NextResponse } from "next/server";

// In-memory store — resets on server restart / cold start.
// This is a mock persistence layer for the assignment; swap with a real DB
// (MongoDB, Postgres, etc.) for production use.
const leads = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, teamSize, message } = body;

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "Name, email, and company are required." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const lead = {
      id: Date.now().toString(),
      name,
      email,
      company,
      teamSize: teamSize || null,
      message: message || null,
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);
    console.log("New lead captured:", lead);

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ leads });
  
}
