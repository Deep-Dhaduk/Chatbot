import { deleteUserById, getUser } from "@/lib/db/queries";

import { authGuard } from "@/lib/guards/auth.guard";
export const maxDuration = 60;

export async function DELETE(request: Request, context: any) {
  const session: any = await authGuard(request);

  if (!session || !session.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const user = await getUser(session?.user?.email);

    if (user.length === 0) {
      return new Response("Unauthorized", { status: 401 });
    }

    await deleteUserById(user[0].id);

    return new Response("User deleted successfully", { status: 200 });
  } catch (error) {
    return new Response("Failed to delete user", {
      status: 500,
    });
  }
}
