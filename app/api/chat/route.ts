import { NextRequest } from "next/server";
import { auth } from "@poly-x/next/server";

type AgentReply = {
  success?: boolean;
  data?: unknown;
  conversationId?: string;
  sessionId?: string;
  message?: string;
  error?: unknown;
  code?: string;
};

function extractAnswer(data: unknown): string {
  if (typeof data === "string") return data;
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    for (const key of ["response", "answer", "message", "content", "output", "text"]) {
      if (typeof record[key] === "string" && record[key]) return record[key] as string;
    }
  }
  return "";
}

function extractError(body: AgentReply, status: number): string {
  if (typeof body.error === "string") return body.error;
  if (body.error && typeof body.error === "object") {
    const record = body.error as Record<string, unknown>;
    if (typeof record.message === "string") return record.message;
    if (typeof record.code === "string") return record.code;
  }
  if (typeof body.message === "string") return body.message;
  if (typeof body.code === "string") return body.code;
  return `Alara agent returned HTTP ${status}`;
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session.isSignedIn) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const invokeUrl = process.env.ALARA_AGENT_INVOKE_URL;
  const apiKey = process.env.ALARA_AGENT_API_KEY;
  if (!invokeUrl || !apiKey) {
    return Response.json(
      { error: "Alara agent is not configured (ALARA_AGENT_INVOKE_URL, ALARA_AGENT_API_KEY)." },
      { status: 500 }
    );
  }

  try {
    const { question, conversationId, sessionId } = await request.json();

    if (!question || typeof question !== "string") {
      return Response.json({ error: "No question provided" }, { status: 400 });
    }

    const upstream = await fetch(invokeUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({
        message: question,
        ...(typeof conversationId === "string" && conversationId ? { conversationId } : {}),
        sessionId: typeof sessionId === "string" && sessionId ? sessionId : crypto.randomUUID(),
        metadata: { source: "airport-ccu-copilot" },
        stream: false,
      }),
    });

    const text = await upstream.text();
    let body: AgentReply = {};
    try {
      body = JSON.parse(text) as AgentReply;
    } catch {
      body = { message: text.slice(0, 300) };
    }

    if (!upstream.ok || body.success === false) {
      const message = extractError(body, upstream.status);
      console.error("Alara agent error:", upstream.status, message);
      return Response.json(
        { error: message },
        { status: upstream.ok ? 502 : upstream.status }
      );
    }

    const answer = extractAnswer(body.data) || "No response generated.";
    return Response.json({
      answer,
      conversationId: body.conversationId,
      sessionId: body.sessionId,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("AI Chat API error:", message);
    return Response.json({ error: `Failed to reach the Alara agent: ${message}` }, { status: 502 });
  }
}
