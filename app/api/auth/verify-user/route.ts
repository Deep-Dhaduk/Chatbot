import { getUser } from "@/lib/db/queries";
import { jwtVerify, JWTPayload } from "jose";

export async function POST(request: Request) {
  try {
    const { token } = await request.json();
    const JWT_SECRET = process.env.FORGOT_PASSWORD_JWT_SECRET || "";

    if (!token) throw new Error("Please pass token");

    const { payload } = await jwtVerify(token, new TextEncoder().encode(JWT_SECRET));

    const isTokenExpired = (payload: JWTPayload): boolean => {
      if (!payload.exp) return true;

      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp < currentTime;
    }

    if (isTokenExpired(payload)) {
      throw new Error("Token has expired. Please request a new one.");
    }

    const { email } = payload;

    const users = await getUser(email as string);
    if (!users.length) {
      return new Response(JSON.stringify({ status: "failed", message: "User not found" }), { status: 404 });
    }

    return new Response(JSON.stringify({ status: "success", message: "Token verified successfully", data: { userEmail: email } }), { status: 200 });

  } catch (error: any) {
    return new Response(JSON.stringify({ status: "error", message: error.message || "Internal server error" }), { status: 500 });
  }
}
