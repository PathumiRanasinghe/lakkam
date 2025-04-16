import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Business } from "@/models/Business";

export async function GET(
  req: NextRequest,
  context: { params: { id: string } }
) {
  await dbConnect();

  // Explicitly await params if they are asynchronous in Next.js context
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json(
      { error: "Business ID is required" },
      { status: 400 }
    );
  }

  console.log("Fetching business with ID:", id);

  try {
    const business = await Business.findById(id);
    if (!business) {
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(business);
  } catch (err) {
    console.error("Error fetching business:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
