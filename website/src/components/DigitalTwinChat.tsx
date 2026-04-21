"use client";

import { FormEvent, useState } from "react";

type UiMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      role: "assistant",
      content:
        "I am Ivaylo's Digital Twin. Ask about his career journey, architecture work, leadership, or AI/MLOps focus.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = input.trim();
    if (!question || isLoading) {
      return;
    }

    const nextMessages = [...messages, { role: "user" as const, content: question }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/digital-twin-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };

      if (!response.ok || !data.answer) {
        throw new Error(data.error ?? "Digital Twin request failed.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.answer! }]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send question.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="mt-6 panel rounded-2xl p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">AI Digital Twin</p>
          <h2 className="mt-2 text-2xl font-semibold">Ask About My Career</h2>
        </div>
      </div>

      <div className="mt-5 h-80 space-y-3 overflow-y-auto rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-soft)] p-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-6 ${
              message.role === "user"
                ? "ml-auto bg-cyan-500/20 text-cyan-100"
                : "border border-[color:var(--line)] bg-[color:var(--surface)] text-slate-200"
            }`}
          >
            {message.content}
          </div>
        ))}
        {isLoading ? (
          <div className="w-fit rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm text-slate-300">
            Thinking...
          </div>
        ) : null}
      </div>

      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3 md:flex-row">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask: What impact did you drive at CloudSigma?"
          className="w-full rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl border border-cyan-300/50 bg-cyan-400/15 px-5 py-3 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25 disabled:opacity-60"
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>

      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
    </section>
  );
}
