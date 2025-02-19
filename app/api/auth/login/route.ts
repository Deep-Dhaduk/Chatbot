import { signIn } from "@/app/(auth)/auth";
import { SignJWT } from "jose";
import { getUser } from "@/lib/db/queries";
import { apiHeaders } from "@/lib/utils";

const JWT_SECRET = process.env.JWT_SECRET || "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const signInResult = await signIn("credentials", {
      email: body.email,
      password: body.password,
      redirect: false,
    });

    if (!signInResult?.error) {
      const users = await getUser(body.email);
      const user = users[0];
      const payload = {
        userId: user.id,
        email: user.email,
        iat: Date.now() / 1000,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
      };
      const token = await new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .sign(new TextEncoder().encode(JWT_SECRET));

      return new Response(
        JSON.stringify({
          status: "success",
          token: token || "",
          user: {...user, password: null},
        }),
        {
          status: 200,
          headers: apiHeaders,
        }
      );
    } else {
      return new Response(
        JSON.stringify({
          status: "failed",
          message: signInResult.error,
        }),
        {
          status: 401,
          headers: apiHeaders,
        }
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({
        status: "error",
        message: "Internal server error",
      }),
      {
        status: 500,
        headers: apiHeaders,
      }
    );
  }
}
