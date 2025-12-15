/**
 * Centralized logging utility
 * In production, this should be replaced with a proper logging service
 * For now, it provides a consistent interface and can be easily swapped
 */

type LogLevel = "log" | "error" | "warn" | "info" | "debug";

class Logger {
  private isDevelopment = process.env.NODE_ENV === "development";

  private emit(level: LogLevel, message: string, ...args: unknown[]): void {
    if (!this.isDevelopment && level === "debug") {
      return; // Skip debug logs in production
    }

    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;

    switch (level) {
      case "error":
        console.error(prefix, message, ...args);
        break;
      case "warn":
        console.warn(prefix, message, ...args);
        break;
      case "info":
        console.info(prefix, message, ...args);
        break;
      case "debug":
        console.debug(prefix, message, ...args);
        break;
      default:
        console.log(prefix, message, ...args);
    }
  }

  log(message: string, ...args: unknown[]): void {
    this.emit("log", message, ...args);
  }

  error(message: string, ...args: unknown[]): void {
    this.emit("error", message, ...args);
  }

  warn(message: string, ...args: unknown[]): void {
    this.emit("warn", message, ...args);
  }

  info(message: string, ...args: unknown[]): void {
    this.emit("info", message, ...args);
  }

  debug(message: string, ...args: unknown[]): void {
    this.emit("debug", message, ...args);
  }
}

export const logger = new Logger();
