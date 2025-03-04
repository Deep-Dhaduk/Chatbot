
import { getUser } from "@/lib/db/queries";
import { SignJWT, jwtVerify } from "jose";
import { sendResetPasswordEmail } from "@/lib/loops/sendEmail";


export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    const JWT_SECRET = process.env.FORGOT_PASSWORD_JWT_SECRET || "";

    // Fetch user
    const users = await getUser(email);

    if (!users.length) {
      return new Response(JSON.stringify({ status: "failed", message: "User not found" }), { status: 404 });
    }

      const resetToken = await new SignJWT({email})
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("1d") 
        .sign(new TextEncoder().encode(JWT_SECRET));

    // Send forgot email
    await sendResetPasswordEmail(email, resetToken);

    return new Response(JSON.stringify({ status: "success", message: "Email sent successfully" }), { status: 200 });
  } catch (error: any) {
    return new Response(JSON.stringify({ status: "error", message: "Link has been expired. please try to forgot password again!" }), { status: 500 });
  }
}
