/**
 * Configuration management for P1
 */

import { config } from "dotenv";

// Load .env file
config();

export interface P1Config {
  // LLM Provider settings
  llmProvider: string;
  llmModel: string;
  llmApiKey?: string;
  llmBaseUrl?: string;

  // Server settings
  port: number;
  host: string;

  // Feature flags
  enableTools: boolean;
  enableMemory: boolean;
  debug: boolean;
}

function getEnv(key: string, defaultValue?: string): string | undefined {
  return process.env[key] || defaultValue;
}

function getEnvBool(key: string, defaultValue: boolean): boolean {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  return value.toLowerCase() === "true" || value === "1";
}

export const p1Config: P1Config = {
  llmProvider: getEnv("P1_LLM_PROVIDER", "openai")!,
  llmModel: getEnv("P1_LLM_MODEL", "gpt-4")!,
  llmApiKey: getEnv("P1_LLM_API_KEY"),
  llmBaseUrl: getEnv("P1_LLM_BASE_URL"),
  port: parseInt(getEnv("P1_PORT", "3000")!, 10),
  host: getEnv("P1_HOST", "127.0.0.1")!,
  enableTools: getEnvBool("P1_ENABLE_TOOLS", true),
  enableMemory: getEnvBool("P1_ENABLE_MEMORY", false),
  debug: getEnvBool("P1_DEBUG", false),
};

export default p1Config;
