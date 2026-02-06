import { NextResponse } from "next/server";
import { getNotices } from "@/lib/data";

export async function GET() {
  return NextResponse.json(getNotices());
}
