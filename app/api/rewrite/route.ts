import { gemini } from "@/lib/gemini";
import { REWRITE_SYSTEM_PROMPT, buildRewritePrompt } from "@/lib/prompts";
import type { RewriteRequest } from "@/lib/types";

async function* streamRewrite(body: RewriteRequest): AsyncGenerator<Uint8Array> {
  const encoder = new TextEncoder();
  const model = gemini.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: REWRITE_SYSTEM_PROMPT,
    generationConfig: { maxOutputTokens: 2048 },
  });

  const result = await model.generateContentStream(buildRewritePrompt(body));
  for await (const chunk of result.stream) {
    const text = chunk.text();
    if (text) yield encoder.encode(text);
  }
}

function iteratorToStream(iterator: AsyncGenerator<Uint8Array>) {
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { value, done } = await iterator.next();
      if (done) {
        controller.close();
      } else {
        controller.enqueue(value);
      }
    },
  });
}

export async function POST(request: Request) {
  const body: RewriteRequest = await request.json();

  if (!body.originalText?.trim()) {
    return new Response("改善する文章を入力してください", { status: 400 });
  }
  if (!body.instructions?.trim()) {
    return new Response("改善の指示を入力してください", { status: 400 });
  }

  return new Response(iteratorToStream(streamRewrite(body)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
