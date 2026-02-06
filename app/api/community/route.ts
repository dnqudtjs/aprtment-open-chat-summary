import { NextResponse } from "next/server";
import { getCommunityInfos } from "@/lib/data";

export async function GET() {
  return NextResponse.json(getCommunityInfos());
}
