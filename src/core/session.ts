/**
 * Session management for P1
 */

import { randomUUID } from "crypto";

export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

export interface Session {
  id: string;
  userId?: string;
  messages: Message[];
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export class SessionManager {
  private sessions = new Map<string, Session>();

  create(userId?: string, metadata?: Record<string, unknown>): Session {
    const session: Session = {
      id: randomUUID(),
      userId,
      messages: [],
      metadata: metadata || {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.sessions.set(session.id, session);
    return session;
  }

  get(sessionId: string): Session | undefined {
    return this.sessions.get(sessionId);
  }

  addMessage(sessionId: string, message: Omit<Message, "timestamp">): Message {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session "${sessionId}" not found`);
    }
    const msg: Message = { ...message, timestamp: new Date() };
    session.messages.push(msg);
    session.updatedAt = new Date();
    return msg;
  }

  getHistory(sessionId: string, limit?: number): Message[] {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session "${sessionId}" not found`);
    }
    const messages = session.messages;
    return limit ? messages.slice(-limit) : messages;
  }

  delete(sessionId: string): boolean {
    return this.sessions.delete(sessionId);
  }
}

// Global session manager instance
export const sessionManager = new SessionManager();
