"use client";

import T from "@/components/site/ai-t";
import { useState } from "react";

import { paint } from "@/components/site/code-paint";
import { CopyButton } from "@/components/site/copy-button";
import { Button } from "@/components/ui/button";

const examples = (base: string, model: string): Record<string, string> => ({
  "OpenAI SDK": `import os
from openai import OpenAI

client = OpenAI(
    base_url="${base}/v1",
    api_key=os.environ["OCTA_API_KEY"],
)

reply = client.chat.completions.create(
    model="${model}",
    messages=[{"role": "user", "content": "Hello"}],
)
print(reply.choices[0].message.content)`,
  LangChain: `import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="${model}",
    base_url="${base}/v1",
    api_key=os.environ["OCTA_API_KEY"],
)

print(llm.invoke("Hello").content)`,
  "Vercel AI SDK": `import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { generateText } from "ai";

const octa = createOpenAICompatible({
  name: "octa",
  baseURL: "${base}/v1",
  apiKey: process.env.OCTA_API_KEY,
});

const { text } = await generateText({
  model: octa("${model}"),
  prompt: "Hello",
});
console.log(text);`,
  CrewAI: `import os
from crewai import LLM, Agent

llm = LLM(
    model="openai/${model}",
    base_url="${base}/v1",
    api_key=os.environ["OCTA_API_KEY"],
)

agent = Agent(
    role="Researcher",
    goal="Answer questions clearly",
    backstory="A careful analyst",
    llm=llm,
)
print(agent.kickoff("Hello").raw)`,
});

export function AgentSnippets({ base, model, href }: { base: string; model: string; href: string }) {
  const all = examples(base, model);
  const [tab, setTab] = useState("OpenAI SDK");

  return (
    <div className="max-w-container mx-auto grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div className="flex flex-col items-start gap-5">
        <h2 className="text-3xl font-semibold text-balance sm:text-5xl"><T>Built for agents</T></h2>
        <p className="text-muted-foreground text-lg">
          <T>Octa’s API is OpenAI compatible. Point your agent framework at our base URL, add your key and pick a model.</T>
        </p>
        <Button size="lg" asChild>
          <a href={href} target="_blank" rel="noopener"><T>Open AI Studio</T></a>
        </Button>
      </div>
      <div className="border-border/10 bg-muted/40 min-w-0 overflow-hidden rounded-2xl border">
        <div className="border-border/10 flex flex-wrap gap-1 border-b p-2">
          {Object.keys(all).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === tab}
              onClick={() => setTab(name)}
              className="text-muted-foreground aria-pressed:bg-foreground/10 aria-pressed:text-foreground rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap sm:px-3 sm:text-sm"
            >
              {name}
            </button>
          ))}
        </div>
        {/* All examples share one cell, so the box fits the longest: no scrollbar, no jumping. */}
        <div className="grid p-3 text-left text-[11px] leading-relaxed sm:p-5 sm:text-[13px]">
          {Object.entries(all).map(([name, text]) => (
            <pre key={name} aria-hidden={name !== tab} className={`col-start-1 row-start-1 min-w-0 break-words whitespace-pre-wrap ${name === tab ? "" : "invisible"}`}>
              <code>{paint(text)}</code>
            </pre>
          ))}
        </div>
        <div className="border-border/10 flex justify-center border-t p-3">
          <CopyButton key={tab} text={all[tab]} />
        </div>
      </div>
    </div>
  );
}
