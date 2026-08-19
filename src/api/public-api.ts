import { type APIRequestContext, expect } from '@playwright/test';
import { joinUrl, urls } from '../config';

export class PublicApi {
  constructor(private readonly request: APIRequestContext) {}

  async expectDocsUp(): Promise<void> {
    const response = await this.request.get(joinUrl(urls.devs, '/getting-started/'), {
      maxRedirects: 5,
    });
    expect(response.status(), 'developer docs should be reachable').toBeLessThan(400);
  }

  async expectHelpUp(): Promise<void> {
    const response = await this.request.get(urls.help, { maxRedirects: 5 });
    expect(response.ok(), `help center ${response.status()}`).toBeTruthy();
  }

  /** Unauthenticated integration API must not leak account data. */
  async expectProjectListUnauthorized(): Promise<void> {
    const response = await this.request.get(
      joinUrl(urls.api, '/api/integration/v1/project/list'),
      { maxRedirects: 0 },
    );
    expect(
      [401, 403].includes(response.status()),
      `expected 401/403, got ${response.status()}`,
    ).toBeTruthy();
  }
}
