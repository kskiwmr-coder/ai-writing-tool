import { gemini } from "@/lib/gemini";
import { SUMMARY_SYSTEM_PROMPT, buildSummaryPrompt } from "@/lib/prompts";
import type { SummaryRequest } from "@/lib/types";

async function* streamSummary(body: SummaryRequest): AsyncGenerator<Uint8Array> {
  const encoder = new TextEncoder();
  const model = gemini.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SUMMARY_SYSTEM_PROMPT,
    generationConfig: { maxOutputTokens: 1024 },
  });

  const result = await model.generateContentStream(buildSummaryPrompt(body));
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
  const body: SummaryRequest = await request.json();

  if (!body.text?.trim()) {
    return new Response("要約する文章を入力してください", { status: 400 });
  }

  return new Response(iteratorToStream(streamSummary(body)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
