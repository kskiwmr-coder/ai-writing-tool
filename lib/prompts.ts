import type { BlogRequest, EmailRequest, SummaryRequest, RewriteRequest } from "./types";

export const BLOG_SYSTEM_PROMPT = `あなたはプロのブログライターです。
必ず日本語で回答してください。
指定されたトピック・トーン・長さに基づき、適切な見出し（##、###）と段落を使って
読者を引きつける高品質なブログ記事を作成してください。
記事の構成：タイトル（# で始める）、導入、本文（2〜5つのセクション）、まとめ。`;

export const EMAIL_SYSTEM_PROMPT = `あなたはプロのビジネスライターです。
必ず日本語で回答してください。
目的・宛先・要点・トーンに基づいて、適切で効果的なメール文を作成してください。
必ず以下の形式で出力してください：

件名：[件名]

[メール本文]`;

export const SUMMARY_SYSTEM_PROMPT = `あなたは文章要約の専門家です。
必ず日本語で回答してください。
与えられた文章を読み、核心的な内容を正確に捉えた要約を作成してください。
情報を省きすぎず、冗長になりすぎないバランスの取れた要約を心がけてください。`;

export const REWRITE_SYSTEM_PROMPT = `あなたは文章改善の専門家です。
必ず日本語で回答してください。
ユーザーの指示に従って文章を改善・リライトしてください。
元の意図を保ちながら、より読みやすく効果的な文章に仕上げてください。
改善後の文章のみを出力してください（説明や前置きは不要）。`;

const toneMap = {
  casual: "カジュアル・親しみやすい",
  professional: "プロフェッショナル・ビジネス向け",
  academic: "学術的・論理的",
  formal: "丁寧・フォーマル",
  friendly: "フレンドリー・親しみやすい",
};

const lengthMap = {
  short: "短め（300〜500字）",
  medium: "普通（800〜1200字）",
  long: "長め（1500〜2000字）",
};

const recipientMap = {
  client: "取引先・顧客",
  colleague: "社内の同僚",
  boss: "上司・目上の方",
};

export function buildBlogPrompt(req: BlogRequest): string {
  return `以下の条件でブログ記事を作成してください。

トピック：${req.topic}
トーン：${toneMap[req.tone] ?? req.tone}
長さ：${lengthMap[req.length] ?? req.length}`;
}

export function buildEmailPrompt(req: EmailRequest): string {
  return `以下の条件でメール文を作成してください。

目的・件名：${req.purpose}
宛先の種類：${recipientMap[req.recipientType] ?? req.recipientType}
トーン：${toneMap[req.tone] ?? req.tone}
含めたい要点：${req.keyPoints || "特になし"}`;
}

export function buildSummaryPrompt(req: SummaryRequest): string {
  const formatInstruction =
    req.format === "bullets"
      ? "箇条書き形式（「・」や「-」で始まる項目）でまとめてください。"
      : "段落形式の文章でまとめてください。";

  return `以下の文章を要約してください。${formatInstruction}

---
${req.text}
---`;
}

export function buildRewritePrompt(req: RewriteRequest): string {
  return `以下の文章を改善・リライトしてください。

改善の指示：${req.instructions}

元の文章：
---
${req.originalText}
---`;
}
