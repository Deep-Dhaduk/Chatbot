import { jwtVerify } from "jose";
import { unixToISO } from "../utils";
import { auth } from "@/app/(auth)/auth";

export const authGuard = async (request: Request) => {
  const token = request.headers.get("Authorization")?.replace("Bearer ", "");

  const JWT_SECRET = process.env.JWT_SECRET || "";

  if (!token) {
    const session = await auth();

    if (!session) {
      return false;
    }

    return session;
  }

  let payload;
  try {
    payload = (await jwtVerify(token, new TextEncoder().encode(JWT_SECRET)))
      .payload;
  } catch {
    return null;
  }
  return {
    expires: unixToISO(Number(payload.exp)),
    user: {
      email: payload.email,
      id: payload.id,
    },
  };
};
