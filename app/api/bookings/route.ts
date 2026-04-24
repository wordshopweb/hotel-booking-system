import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  if (!data.name || !data.email) {
    return NextResponse.json({ success: false, message: "Name and email are required." }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    message: "Booking request received. We will contact you soon.",
    data,
  });
}

export async function GET() {
  return NextResponse.json({ success: true, message: "Booking API is available." });
}
