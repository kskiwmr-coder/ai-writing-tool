export interface BlogRequest {
  topic: string;
  tone: "casual" | "professional" | "academic";
  length: "short" | "medium" | "long";
}

export interface EmailRequest {
  purpose: string;
  recipientType: "client" | "colleague" | "boss";
  keyPoints: string;
  tone: "formal" | "friendly" | "casual";
}

export interface SummaryRequest {
  text: string;
  format: "bullets" | "paragraph";
}

export interface RewriteRequest {
  originalText: string;
  instructions: string;
}
