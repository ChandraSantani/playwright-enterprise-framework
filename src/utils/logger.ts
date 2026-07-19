export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export class Logger {
  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  private static formatMessage(level: LogLevel, message: string, context?: string): string {
    const ctx = context ? ` [${context}]` : '';
    return `[${this.getTimestamp()}] [${level}]${ctx}: ${message}`;
  }

  public static info(message: string, context?: string): void {
    console.log(`\x1b[36m${this.formatMessage(LogLevel.INFO, message, context)}\x1b[0m`);
  }

  public static debug(message: string, context?: string): void {
    if (process.env.DEBUG === 'true') {
      console.log(`\x1b[90m${this.formatMessage(LogLevel.DEBUG, message, context)}\x1b[0m`);
    }
  }

  public static warn(message: string, context?: string): void {
    console.warn(`\x1b[33m${this.formatMessage(LogLevel.WARN, message, context)}\x1b[0m`);
  }

  public static error(message: string, error?: unknown, context?: string): void {
    console.error(`\x1b[31m${this.formatMessage(LogLevel.ERROR, message, context)}\x1b[0m`);
    if (error) {
      console.error(error);
    }
  }
}
