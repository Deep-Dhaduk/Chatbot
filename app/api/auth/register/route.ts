import { SignJWT } from "jose";
import { createUser, getUser } from "@/lib/db/queries";
import { apiHeaders } from "@/lib/utils";
const JWT_SECRET = process.env.JWT_SECRET || "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    const [user] = await getUser(email);

    if (user) {
      return new Response(
        JSON.stringify({
          status: "user_exists",
          message: "User already exists",
        }),
        {
          status: 400,
          headers: apiHeaders,
        }
      );
    }

    await createUser(email, password);

    const users = await getUser(email);
    const newUser = users[0];

    console.log("newUser", newUser);
    const payload = {
      userId: newUser.id,
      email: newUser.email,
      iat: Date.now() / 1000,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
    };
    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: "HS256" })
      .sign(new TextEncoder().encode(JWT_SECRET));

    console.log("token", token);

    return new Response(
      JSON.stringify({
        status: "success",
        token: token || "",
        user: {...newUser, password: null},
      }),
      {
        status: 200,
        headers: apiHeaders,
      }
    );
  } catch (error) {
    console.log(error);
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
