import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "@/models/User";
import { dbConnect } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { message: "Please provide both email and password." },
        { status: 400 }
      );
    }

    await dbConnect();

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const token = jwt.sign(
      { userId: user._id, firstName: user.firstName}, 
      process.env.JWT_SECRET || "default_secret",
      { expiresIn: "2h" }
    );
    

    // If you want to set cookie:
    const response = NextResponse.json(
      { message: "Login successful", token },
      { status: 200 }
    );

    response.headers.set(
      "Set-Cookie",
      `token=${token}; HttpOnly; Path=/; Max-Age=3600; SameSite=Strict`
    );

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error. Please try again." }, { status: 500 });
  }
}
