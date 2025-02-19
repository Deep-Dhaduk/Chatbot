import { jwtVerify } from "jose";
import { apiHeaders, unixToISO } from "../utils";

export const authGuard = async (request: Request) => {
  const token = request.headers.get("Authorization")?.replace("Bearer ", "");

  const JWT_SECRET = process.env.JWT_SECRET || "";

  if (!token) {
    return false;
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
