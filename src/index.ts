/**
 * P1 - Entry point
 */

import {
  Agent,
  p1Config,
  toolRegistry,
  sessionManager,
  Tool,
  ToolDefinition,
} from "./core/index.js";

// Example: Echo tool
const echoTool: Tool = {
  definition: {
    name: "echo",
    description: "Echo back the input message",
    parameters: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "The message to echo",
          required: true,
        },
      },
      required: ["message"],
    },
  },
  handler: async (args) => {
    return { echoed: args.message };
  },
};

// Example: Calculator tool
const calcTool: Tool = {
  definition: {
    name: "calculator",
    description: "Perform basic arithmetic operations",
    parameters: {
      type: "object",
      properties: {
        operation: {
          type: "string",
          description: "The operation to perform: add, subtract, multiply, divide",
          required: true,
          enum: ["add", "subtract", "multiply", "divide"],
        },
        a: {
          type: "number",
          description: "First number",
          required: true,
        },
        b: {
          type: "number",
          description: "Second number",
          required: true,
        },
      },
      required: ["operation", "a", "b"],
    },
  },
  handler: async (args) => {
    const { operation, a, b } = args as { operation: string; a: number; b: number };
    switch (operation) {
      case "add":
        return { result: a + b };
      case "subtract":
        return { result: a - b };
      case "multiply":
        return { result: a * b };
      case "divide":
        if (b === 0) throw new Error("Division by zero");
        return { result: a / b };
      default:
        throw new Error(`Unknown operation: ${operation}`);
    }
  },
};

// Register built-in tools
toolRegistry.register(echoTool);
toolRegistry.register(calcTool);

// Create agent instance
const agent = new Agent({
  config: p1Config,
  toolRegistry,
  sessionManager,
});

// Main function
async function main() {
  console.log("🚀 P1 Agent Framework Started");
  console.log(`   Provider: ${p1Config.llmProvider}`);
  console.log(`   Model: ${p1Config.llmModel}`);
  console.log(`   Tools: ${toolRegistry.list().length} registered`);
  console.log();

  // Create a new session
  const session = agent.createSession();
  console.log(`Session created: ${session.id}`);

  // Example: Execute echo tool
  const echoResult = await agent.executeTool(session.id, "echo", {
    message: "Hello, P1!",
  });
  console.log("Echo result:", echoResult);

  // Example: Execute calculator
  const calcResult = await agent.executeTool(session.id, "calculator", {
    operation: "multiply",
    a: 7,
    b: 6,
  });
  console.log("Calculator result:", calcResult);

  // Example: Chat (placeholder)
  const response = await agent.chat(session.id, "Hello!");
  console.log("Chat response:", response.content);
}

// Run if this is the main module
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { agent, toolRegistry, sessionManager, p1Config };
export default agent;
