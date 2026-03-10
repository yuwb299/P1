/**
 * Agent orchestration for P1
 */

import { ToolRegistry, ToolContext } from "./tool.js";
import { SessionManager, Session } from "./session.js";
import { P1Config } from "./config.js";

export interface AgentOptions {
  config: P1Config;
  toolRegistry: ToolRegistry;
  sessionManager: SessionManager;
}

export interface AgentResponse {
  content: string;
  toolCalls?: ToolCall[];
  metadata?: Record<string, unknown>;
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export class Agent {
  private config: P1Config;
  private toolRegistry: ToolRegistry;
  private sessionManager: SessionManager;

  constructor(options: AgentOptions) {
    this.config = options.config;
    this.toolRegistry = options.toolRegistry;
    this.sessionManager = options.sessionManager;
  }

  async chat(sessionId: string, message: string): Promise<AgentResponse> {
    let session = this.sessionManager.get(sessionId);
    if (!session) {
      session = this.sessionManager.create(undefined, { source: "agent" });
      sessionId = session.id;
    }

    // Add user message
    this.sessionManager.addMessage(sessionId, {
      role: "user",
      content: message,
    });

    // TODO: Call LLM with tool definitions
    // This is a placeholder implementation
    const response: AgentResponse = {
      content: `Received: ${message}`,
      metadata: { sessionId },
    };

    // Add assistant response
    this.sessionManager.addMessage(sessionId, {
      role: "assistant",
      content: response.content,
    });

    return response;
  }

  async executeTool(
    sessionId: string,
    toolName: string,
    args: Record<string, unknown>
  ): Promise<unknown> {
    const context: ToolContext = {
      sessionId,
    };
    return this.toolRegistry.execute(toolName, args, context);
  }

  getSession(sessionId: string): Session | undefined {
    return this.sessionManager.get(sessionId);
  }

  createSession(userId?: string): Session {
    return this.sessionManager.create(userId);
  }
}

export default Agent;
