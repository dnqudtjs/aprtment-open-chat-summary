import { NextResponse } from "next/server";
import { getDailyChats } from "@/lib/data";

export async function GET() {
  return NextResponse.json(getDailyChats());
}
