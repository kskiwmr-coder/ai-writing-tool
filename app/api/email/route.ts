import { gemini } from "@/lib/gemini";
import { EMAIL_SYSTEM_PROMPT, buildEmailPrompt } from "@/lib/prompts";
import type { EmailRequest } from "@/lib/types";

async function* streamEmail(body: EmailRequest): AsyncGenerator<Uint8Array> {
  const encoder = new TextEncoder();
  const model = gemini.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: EMAIL_SYSTEM_PROMPT,
    generationConfig: { maxOutputTokens: 2048 },
  });

  const result = await model.generateContentStream(buildEmailPrompt(body));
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
  const body: EmailRequest = await request.json();

  if (!body.purpose?.trim()) {
    return new Response("目的を入力してください", { status: 400 });
  }

  return new Response(iteratorToStream(streamEmail(body)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
