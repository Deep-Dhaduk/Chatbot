import { NextResponse } from "next/server";
import {
  streamText,
} from "ai";
import { myProvider } from "@/lib/ai/models";
import { authGuard } from "@/lib/guards/auth.guard";
import { recommendationPrompt } from "@/lib/ai/prompts";
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const session: any = await authGuard(request);

    if (!session || !session.user || !session.user.id) {
      return new Response("Unauthorized", { status: 401 });
    }
    const { messages }: { messages: any } = await request.json();

    const { fullStream } = streamText({
      model: myProvider.languageModel("artifact-model"),
      prompt: recommendationPrompt(messages)
    });

    const reader = fullStream.getReader();
    let resultText = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        if (value.type === "text-delta") {
          resultText += value.textDelta;
        }
      }
    } catch (error) {
      console.error("Error reading AI response stream:", error);
    }

    const suggestions = resultText.split("\n").map((q) => q.trim()).filter(Boolean);
    return new Response(
      JSON.stringify({ suggestions }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error generating suggestions:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
