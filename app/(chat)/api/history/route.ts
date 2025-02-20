import { getChatsByUserId } from "@/lib/db/queries";
import { authGuard } from "@/lib/guards/auth.guard";

export async function GET(request: Request) {
  const session: any = await authGuard(request);
  if (!session || !session.user) {
    return Response.json("Unauthorized!", { status: 401 });
  }

  // biome-ignore lint: Forbidden non-null assertion.
  const chats = await getChatsByUserId({ id: session.user.id! });
  return Response.json(chats);
}
