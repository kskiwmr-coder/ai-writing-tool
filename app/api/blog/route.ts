import { gemini } from "@/lib/gemini";
import { BLOG_SYSTEM_PROMPT, buildBlogPrompt } from "@/lib/prompts";
import type { BlogRequest } from "@/lib/types";

async function* streamBlog(body: BlogRequest): AsyncGenerator<Uint8Array> {
  const encoder = new TextEncoder();
  const model = gemini.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: BLOG_SYSTEM_PROMPT,
    generationConfig: { maxOutputTokens: 4096 },
  });

  const result = await model.generateContentStream(buildBlogPrompt(body));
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
  const body: BlogRequest = await request.json();

  if (!body.topic?.trim()) {
    return new Response("トピックを入力してください", { status: 400 });
  }

  return new Response(iteratorToStream(streamBlog(body)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
