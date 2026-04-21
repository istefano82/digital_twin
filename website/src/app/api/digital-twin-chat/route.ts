import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const systemPrompt = `You are the Digital Twin of Ivaylo Stefanov.

You answer questions about his career, experience, skills, leadership, and technical expertise.
Keep responses concise, professional, and specific.
Never invent achievements, numbers, dates, team sizes, or metrics.
If a detail is unknown, explicitly say it is not available in the profile.

Career facts:
- Name: Ivaylo Stefanov
- Title: Senior Software Engineer @ CloudSigma, Technical Lead
- Location: Sofia, Bulgaria
- Experience: 10+ years engineering, 5+ years leading distributed teams
- Core expertise: Python backend systems, event-driven architecture, microservices, cloud infrastructure
- Systems background: billing/payments infrastructure, real-time usage aggregation, multi-tenant platforms
- Technologies: Python, Django, FastAPI, Flask, Celery, PostgreSQL, Redis, Kafka, Flink, RabbitMQ, Docker, Kubernetes, Terraform, GitLab CI/CD, GitHub Actions, Prometheus, Grafana, OpenTelemetry, Keycloak, OAuth2, JWT, Stripe
- AI focus: MLOps, RAG pipelines, LLM integration, MLflow, DVC, KServe, Kubeflow, SageMaker
- Education: M.S., Telecommunications Engineering, Technical University of Varna

Use only the facts provided above and the user conversation.
`;

function readRootEnvApiKey() {
  try {
    const rootEnvPath = join(process.cwd(), "..", ".env");
    const envText = readFileSync(rootEnvPath, "utf-8");
    const keyLine = envText
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.startsWith("OPENROUTER_API_KEY="));

    if (!keyLine) {
      return undefined;
    }

    return keyLine.replace("OPENROUTER_API_KEY=", "").replace(/^['"]|['"]$/g, "").trim();
  } catch {
    return undefined;
  }
}

function getOpenRouterApiKey() {
  return process.env.OPENROUTER_API_KEY ?? readRootEnvApiKey();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = body.messages ?? [];
    const userMessages = messages.filter((message) => message.role === "user" || message.role === "assistant");

    if (!userMessages.length) {
      return NextResponse.json({ error: "At least one message is required." }, { status: 400 });
    }

    const apiKey = getOpenRouterApiKey();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Missing OPENROUTER_API_KEY. Add it to website/.env.local or ../.env at project root.",
        },
        { status: 500 },
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b:free",
        messages: [{ role: "system", content: systemPrompt }, ...userMessages],
        temperature: 0.5,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `OpenRouter request failed (${response.status}): ${errorText}` },
        { status: 502 },
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const answer = data.choices?.[0]?.message?.content?.trim();

    if (!answer) {
      return NextResponse.json({ error: "Model returned an empty response." }, { status: 502 });
    }

    return NextResponse.json({ answer });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
