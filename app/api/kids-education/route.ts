import { NextResponse } from "next/server";
import { getKidsEducations } from "@/lib/data";

export async function GET() {
  return NextResponse.json(getKidsEducations());
}
