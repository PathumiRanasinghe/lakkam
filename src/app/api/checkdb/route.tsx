import { dbConnect } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect(); // Ensure dbConnect is awaited properly
    console.log("hit db connect", new Date().getSeconds());

    return NextResponse.json({ message: "Connected successfully" }); // Use JSON response
  } catch (error) {
    console.error("Database connection error:", error);
    return NextResponse.json({ error: "Failed to connect to database" }, { status: 500 });
  }
}
