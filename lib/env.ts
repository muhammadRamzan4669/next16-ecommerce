/**
 * Environment variable validation and type-safe access
 * This ensures all required environment variables are present and properly typed
 */

function getEnvVar(key: string, defaultValue?: string): string {
  const value = process.env[key] ?? defaultValue;
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${key}. Please set it in your .env file.`,
    );
  }
  return value;
}

function getOptionalEnvVar(
  key: string,
  defaultValue?: string,
): string | undefined {
  return process.env[key] ?? defaultValue;
}

// Database
export const DATABASE_URL = getEnvVar("DATABASE_URL");

// Better Auth
export const BETTER_AUTH_URL = getOptionalEnvVar("BETTER_AUTH_URL");
export const BETTER_AUTH_TRUSTED_ORIGINS = getOptionalEnvVar(
  "BETTER_AUTH_TRUSTED_ORIGINS",
);

// Polar.sh
export const POLAR_ACCESS_TOKEN = getOptionalEnvVar("POLAR_ACCESS_TOKEN", "");
export const POLAR_WEBHOOK_SECRET = getOptionalEnvVar("POLAR_WEBHOOK_SECRET", "");
export const POLAR_SERVER = getOptionalEnvVar("POLAR_SERVER", "sandbox");

// Base URL
export const NEXT_PUBLIC_BASE_URL = getOptionalEnvVar("NEXT_PUBLIC_BASE_URL");
export const VERCEL_URL = getOptionalEnvVar("VERCEL_URL");

// Node Environment
export const NODE_ENV = getOptionalEnvVar("NODE_ENV", "development") as
  | "development"
  | "production"
  | "test";

/**
 * Get the base URL for the application
 * Priority: BETTER_AUTH_URL > NEXT_PUBLIC_BASE_URL > VERCEL_URL > localhost
 */
export function getBaseUrl(): string {
  if (BETTER_AUTH_URL) return BETTER_AUTH_URL;
  if (NEXT_PUBLIC_BASE_URL) return NEXT_PUBLIC_BASE_URL;
  if (VERCEL_URL) return `https://${VERCEL_URL}`;
  return "http://localhost:3000";
}

/**
 * Get trusted origins for Better Auth
 */
export function getTrustedOrigins(): string[] {
  const baseURL = getBaseUrl();
  const origins = [baseURL];

  if (NODE_ENV === "development") {
    origins.push("http://localhost:3000", "http://127.0.0.1:3000");
  }

  if (BETTER_AUTH_TRUSTED_ORIGINS) {
    origins.push(...BETTER_AUTH_TRUSTED_ORIGINS.split(","));
  }

  return origins;
}
