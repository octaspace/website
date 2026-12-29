"use client";

import { type ReactNode, useState } from "react";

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

type TokenKind = "comment" | "string" | "keyword" | "literal" | "number" | "class" | "function" | "property" | "decorator";

const tokenStyle: Record<TokenKind, string> = {
  comment: "text-[#7d8590] italic",
  string: "text-[#ce9178]",
  keyword: "text-[#c586c0]",
  literal: "text-[#569cd6]",
  number: "text-[#b5cea8]",
  class: "text-[#4ec9b0]",
  function: "text-[#dcdcaa]",
  property: "text-[#9cdcfe]",
  decorator: "text-[#d7ba7d]",
};

// Dependency-free, Pygments-style tokenizer for the Python and TypeScript snippets above.
const tokenPattern = /(#[^\n]*|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(import|from|as|export|default|const|let|var|async|await|function|return|new|delete|typeof|instanceof|class|extends|this|super|if|elif|else|for|while|in|of|try|except|catch|finally|with|lambda|raise|throw|assert|yield|and|or|not|is)\b|\b(True|False|None|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b|@[A-Za-z_]\w*|\.[A-Za-z_$][\w$]*|\b[A-Za-z_$][\w$]*(?=\s*\()/g;

function paint(code: string) {
  const output: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(tokenPattern)) {
    const index = match.index ?? 0;
    const token = match[0];
    if (index > lastIndex) output.push(code.slice(lastIndex, index));

    let kind: TokenKind;
    if (match[1]) kind = token.startsWith("#") || token.startsWith("//") ? "comment" : "string";
    else if (match[2]) kind = "keyword";
    else if (match[3]) kind = "literal";
    else if (match[4]) kind = "number";
    else if (token.startsWith("@")) kind = "decorator";
    else if (token.startsWith(".")) kind = "property";
    else kind = /^[A-Z]/.test(token) ? "class" : "function";

    output.push(<span key={output.length} className={tokenStyle[kind]}>{token}</span>);
    lastIndex = index + token.length;
  }

  if (lastIndex < code.length) output.push(code.slice(lastIndex));
  return output;
}

export function AgentSnippets({ base, model, href }: { base: string; model: string; href: string }) {
  const all = examples(base, model);
  const [tab, setTab] = useState("OpenAI SDK");

  return (
    <div className="max-w-container mx-auto grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div className="flex flex-col items-start gap-5">
        <h2 className="text-3xl font-semibold text-balance sm:text-5xl">Built for agents</h2>
        <p className="text-muted-foreground text-lg">
          Octa’s API is OpenAI compatible. Point your agent framework at our base URL, add your key and pick a model.
        </p>
        <Button size="lg" asChild>
          <a href={href} target="_blank" rel="noopener">Open AI Studio</a>
        </Button>
      </div>
      <div className="border-border/10 bg-muted/40 min-w-0 overflow-hidden rounded-2xl border">
        <div className="border-border/10 flex gap-1 overflow-x-auto border-b p-2">
          {Object.keys(all).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === tab}
              onClick={() => setTab(name)}
              className="text-muted-foreground aria-pressed:bg-foreground/10 aria-pressed:text-foreground rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap"
            >
              {name}
            </button>
          ))}
        </div>
        {/* Fixed height, so the page does not jump between tabs. */}
        <pre className="h-[24rem] overflow-auto p-5 text-left text-[13px] leading-relaxed">
          <code>{paint(all[tab])}</code>
        </pre>
        <div className="border-border/10 flex justify-center border-t p-3">
          <CopyButton key={tab} text={all[tab]} />
        </div>
      </div>
    </div>
  );
}
