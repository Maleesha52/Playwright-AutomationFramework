import * as crypto from 'crypto';

export class GeneralHelper {
  static uniqueId(prefix = ''): string {
    const id = crypto.randomBytes(4).toString('hex');
    return prefix ? `${prefix}_${id}` : id;
  }

  static randomEmail(domain = 'testmail.com'): string {
    return `test_${GeneralHelper.uniqueId()}@${domain}`;
  }

  static randomPhone(): string {
    return `07${Math.floor(Math.random() * 90_000_000 + 10_000_000)}`;
  }

  static randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static randomFrom<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
  }

  static async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  static async retry<T>(fn: () => Promise<T>, retries = 3, delayMs = 1000): Promise<T> {
    let lastErr: Error | undefined;
    for (let i = 1; i <= retries; i++) {
      try { return await fn(); }
      catch (e) {
        lastErr = e as Error;
        if (i < retries) await GeneralHelper.sleep(delayMs);
      }
    }
    throw lastErr;
  }

  static toTitleCase(str: string): string {
    return str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  }
}
