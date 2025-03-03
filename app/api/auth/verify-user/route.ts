import { getUser } from "@/lib/db/queries";
import { jwtVerify } from "jose";


export async function POST(request: Request) {
  try {
    const { token } = await request.json();
    const JWT_SECRET = process.env.JWT_SECRET || "";

    if (!token) throw new Error("Please pass token");

    const payload = (await jwtVerify(token, new TextEncoder().encode(JWT_SECRET))).payload;    
    const { email } = payload;

    // Fetch user
    const users = await getUser(email as string);
    if (!users.length) return new Response(JSON.stringify({ status: "failed", message: "User not found" }), { status: 404 });

    return new Response(JSON.stringify({ status: "success", message: "OTP verified successfully", data: { userEmail: email } }), { status: 200 });
  } catch (error: any) {
    return new Response(JSON.stringify({ status: "error", message: error.message || "Internal server error" }), { status: 500 });
  }
}
