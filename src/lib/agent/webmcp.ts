import { MCP_PATH, TOOLS } from "@/lib/agent/tools";

/**
 * WebMCP: offers the same tools to an AI assistant inside the visitor's own
 * browser. The API is still a draft and moved twice in 2026, so all three
 * homes are tried. Browsers without it do nothing.
 */

interface ModelContext {
  registerTool(tool: object): unknown;
}

const contexts = () => {
  const { toolManager } = window as { toolManager?: ModelContext };
  const { modelContext } = document as { modelContext?: ModelContext };
  const older = (navigator as { modelContext?: ModelContext }).modelContext;
  return { newest: toolManager, older: modelContext ?? older };
};

async function call(name: string, args: unknown) {
  const response = await fetch(MCP_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args ?? {} },
    }),
  });
  const { result, error } = await response.json();
  if (error || result.isError) throw new Error(error?.message ?? result.content[0].text);
  return result as { content: { type: "text"; text: string }[] };
}

const OUTPUT = {
  type: "object",
  properties: { text: { type: "string" } },
  required: ["text"],
};

export async function registerTools() {
  const { newest, older } = contexts();
  for (const { name, title, description, inputSchema } of TOOLS) {
    try {
      if (newest) {
        await newest.registerTool({
          name,
          naturalLanguageProperties: {
            title,
            description,
            inputSchema,
            outputSchema: OUTPUT,
            annotations: { effectHint: "none" },
          },
          execute: async (args: unknown) => ({ text: (await call(name, args)).content[0].text }),
        });
      } else {
        await older?.registerTool({
          name,
          description,
          inputSchema,
          annotations: { readOnlyHint: true },
          execute: (args: unknown) => call(name, args),
        });
      }
    } catch (error) {
      console.warn(`WebMCP: ${name} was not registered`, error);
    }
  }
}
