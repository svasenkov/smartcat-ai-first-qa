import { type Page } from '@playwright/test';

/** Marketing sites often show a consent banner. Ignore if it never appears. */
export async function dismissCookieBanner(page: Page): Promise<void> {
  const candidates = [
    page.getByRole('button', { name: /accept all/i }),
    page.getByRole('button', { name: /^accept$/i }),
    page.getByRole('button', { name: /allow all/i }),
    page.getByRole('button', { name: /agree/i }),
    page.locator('#onetrust-accept-btn-handler'),
  ];

  for (const locator of candidates) {
    try {
      if (await locator.first().isVisible({ timeout: 1500 })) {
        await locator.first().click();
        return;
      }
    } catch {
      // banner not present for this locator
    }
  }
}
