import { getUser, updateUserPassword } from "@/lib/db/queries";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const users = await getUser(email);
    if (!users.length) {
      return new Response(JSON.stringify({ status: "failed", message: "User not found" }), { status: 404 });
    }
    await updateUserPassword(email, password)

    return new Response(JSON.stringify({ status: "success", message: "Password changed successfully" }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ status: "error", message: "Internal server error" }), { status: 500 });
  }
}
