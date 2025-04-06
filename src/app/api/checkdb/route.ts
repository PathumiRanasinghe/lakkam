import { dbConnect } from "../../../lib/db";
import { NextResponse } from "next/server";
import Destination from "@/models/Destination"; // Ensure the correct import of the Destination model

export async function GET() {
  try {
    await dbConnect(); // Ensure dbConnect is awaited properly
    console.log("Connected to DB successfully");

    // Query the 'destinations' collection
    const destinations = await Destination.find(); // Fetch all destinations

    // Log the fetched destinations for debugging
    console.log("Fetched Destinations:", destinations);

    // Check if any destinations are found
    if (!destinations || destinations.length === 0) {
      console.log("No destinations found.");
      return NextResponse.json({ message: "No destinations found" }, { status: 404 });
    }

    // Return the destinations data as JSON
    return NextResponse.json(destinations);
  } catch (error) {
    console.error("Database connection error:", error);
    return NextResponse.json({ error: "Failed to fetch destinations" }, { status: 500 });
  }
}
