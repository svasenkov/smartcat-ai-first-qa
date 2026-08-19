import { type Locator, type Page, expect } from '@playwright/test';
import { dismissCookieBanner } from '../fixtures/cookies';

export class SiteHeader {
  readonly root: Locator;

  constructor(private readonly page: Page) {
    this.root = page.getByTestId('header');
  }

  signIn(): Locator {
    return this.root.getByRole('link', { name: /^sign in$/i });
  }

  startFreeTrial(): Locator {
    return this.root.getByRole('link', { name: /start free trial/i });
  }

  bookADemo(): Locator {
    return this.root.getByRole('link', { name: /book a demo/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.root).toBeVisible();
    await expect(this.signIn()).toBeVisible();
  }
}

export class HomePage {
  readonly header: SiteHeader;

  constructor(private readonly page: Page) {
    this.header = new SiteHeader(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await dismissCookieBanner(this.page);
  }

  heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }
}

export class PricingPage {
  readonly header: SiteHeader;

  constructor(readonly page: Page) {
    this.header = new SiteHeader(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/pricing/');
    await dismissCookieBanner(this.page);
  }

  heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  plan(name: 'Adapt' | 'Accelerate' | 'Anticipate' | 'Autonomous'): Locator {
    return this.page.getByRole('heading', { name }).or(this.page.getByText(name, { exact: true }).first());
  }
}

export class CareersPage {
  constructor(readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/careers/');
    await dismissCookieBanner(this.page);
  }

  heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  openRolesHeading(): Locator {
    return this.page.getByRole('heading', { name: /open roles/i });
  }

  roleLinks(): Locator {
    return this.page.getByRole('link').filter({ hasText: /engineer|designer|manager|qa|sales|product/i });
  }
}

export class SignInPage {
  constructor(readonly page: Page) {}

  async open(appBase: string): Promise<void> {
    await this.page.goto(new URL('/sign-in', appBase).toString());
    await dismissCookieBanner(this.page);
    await this.email().waitFor({ state: 'visible' });
  }

  email(): Locator {
    return this.page.getByRole('textbox', { name: /email/i }).or(this.page.locator('input[type="email"]'));
  }

  continueButton(): Locator {
    return this.page.getByRole('button', { name: /continue|sign in|log in|next/i }).first();
  }

  async submitEmail(value: string): Promise<void> {
    await this.email().fill(value);
    await this.continueButton().click();
  }
}

export class HelpPage {
  constructor(private readonly page: Page) {}

  async open(helpBase: string): Promise<void> {
    await this.page.goto(helpBase);
    await dismissCookieBanner(this.page);
  }

  heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  search(): Locator {
    return this.page.getByPlaceholder(/search/i);
  }
}
