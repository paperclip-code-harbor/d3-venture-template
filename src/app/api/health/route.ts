import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    venture: process.env.VENTURE_NAME ?? "venture-template",
  });
}
