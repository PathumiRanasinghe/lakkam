import { dbConnect } from "@/lib/db";
import { Business } from "@/models/Business";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const businesses = await Business.find();
  return NextResponse.json(businesses);
}
