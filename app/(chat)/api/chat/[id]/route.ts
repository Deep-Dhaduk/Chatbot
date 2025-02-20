import { getChatById, getMessagesByChatId } from "@/lib/db/queries";
import { apiHeaders } from "@/lib/utils";

import { authGuard } from "@/lib/guards/auth.guard";
export const maxDuration = 60;

export async function GET(request: Request, context: any) {
  const params = await context.params;
  let id = params?.id;
  if (!params?.id) {
    const { searchParams } = new URL(request.url);
    id = searchParams.get("id");
  }

  if (!id) {
    return new Response("Not Found", { status: 404 });
  }

  const session: any = await authGuard(request);

  if (!session || !session.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const chat = await getChatById({ id });

    if (!chat) {
      return new Response("Chat not found", { status: 404 });
    }

    if (chat.userId !== session.user.id) {
      return new Response("Unauthorized", { status: 401 });
    }

    const messages = await getMessagesByChatId({ id: chat.id });

    return new Response(JSON.stringify({ chat, messages }), {
      status: 200,
      headers: apiHeaders,
    });
  } catch (error) {
    return new Response("An error occurred while processing your request", {
      status: 500,
    });
  }
}
