import { NextResponse } from "next/server";
import { search } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  if (!q) return NextResponse.json([]);
  return NextResponse.json(search(q));
}
