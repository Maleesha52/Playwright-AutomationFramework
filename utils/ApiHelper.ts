import { APIRequestContext, APIResponse, request } from '@playwright/test';

export class ApiHelper {
  private context!: APIRequestContext;
  private readonly baseUrl: string;
  private authToken: string = '';

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || process.env.API_URL || '';
  }

  async init(): Promise<void> {
    this.context = await request.newContext({
      baseURL: this.baseUrl,
      ignoreHTTPSErrors: true,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
  }

  async dispose(): Promise<void> {
    await this.context?.dispose();
  }

  setToken(token: string): void {
    this.authToken = token;
  }

  private get authHeaders(): Record<string, string> {
    return this.authToken ? { Authorization: `Bearer ${this.authToken}` } : {};
  }

  async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const res = await this.context.get(endpoint, {
      headers: this.authHeaders,
      params,
    });
    await this.assertOk(res);
    return res.json();
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const res = await this.context.post(endpoint, {
      headers: this.authHeaders,
      data,
    });
    await this.assertOk(res);
    return res.json();
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    const res = await this.context.put(endpoint, {
      headers: this.authHeaders,
      data,
    });
    await this.assertOk(res);
    return res.json();
  }

  async patch<T>(endpoint: string, data: unknown): Promise<T> {
    const res = await this.context.patch(endpoint, {
      headers: this.authHeaders,
      data,
    });
    await this.assertOk(res);
    return res.json();
  }

  async delete(endpoint: string): Promise<void> {
    const res = await this.context.delete(endpoint, { headers: this.authHeaders });
    await this.assertOk(res);
  }

  async getAuthToken(email: string, password: string): Promise<string> {
    const res = await this.context.post('/auth/login', { data: { email, password } });
    const body = await res.json();
    this.authToken = body.token ?? body.access_token;
    return this.authToken;
  }

  private async assertOk(res: APIResponse): Promise<void> {
    if (!res.ok()) {
      const body = await res.text();
      throw new Error(`API ${res.status()} ${res.statusText()}: ${body}`);
    }
  }
}
