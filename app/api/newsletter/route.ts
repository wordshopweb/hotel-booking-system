import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ success: false, message: "Please provide a valid email address." }, { status: 400 });
  }

  return NextResponse.json({ success: true, message: "Newsletter signup successful." });
}
