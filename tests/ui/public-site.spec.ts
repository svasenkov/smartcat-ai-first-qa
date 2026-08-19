import { urls } from '../../src/config';
import { expect, story, test } from '../../src/fixtures';

test.describe('Marketing home', () => {
  test('shows the product promise and primary CTAs', async ({ home }) => {
    await story({
      epic: 'Public website',
      feature: 'Home',
      story: 'Visitor can start a trial or sign in',
      severity: 'critical',
    });

    await home.open();
    await expect(home.heading()).toContainText(/AI translation platform|global content/i);
    await home.header.expectLoaded();
    await expect(home.header.startFreeTrial()).toBeVisible();
    await expect(home.header.bookADemo()).toBeVisible();
  });
});

test.describe('Pricing', () => {
  test('lists AI Coworker plans used in the sales motion', async ({ pricing }) => {
    await story({
      epic: 'Public website',
      feature: 'Pricing',
      story: 'Plans Adapt / Accelerate / Anticipate are visible',
      severity: 'critical',
    });

    await pricing.open();
    await expect(pricing.heading()).toContainText(/AI Coworkers/i);
    await expect(pricing.page.getByText('Adapt', { exact: true }).first()).toBeVisible();
    await expect(pricing.page.getByText('Accelerate', { exact: true }).first()).toBeVisible();
    await expect(pricing.page.getByText('Anticipate', { exact: true }).first()).toBeVisible();
  });
});

test.describe('Careers', () => {
  test('loads open roles for a hiring visitor', async ({ careers }) => {
    await story({
      epic: 'Public website',
      feature: 'Careers',
      story: 'Open roles section is populated',
    });

    await careers.open();
    await expect(careers.heading()).toBeVisible();
    await expect(careers.openRolesHeading()).toBeVisible();
    await expect(careers.roleLinks().first()).toBeVisible();
  });
});

test.describe('Sign-in', () => {
  test('rejects an empty or invalid email without hitting an account', async ({ signIn, page }) => {
    await story({
      epic: 'Authentication',
      feature: 'Sign-in',
      story: 'Client-side validation on email',
      severity: 'critical',
    });

    await signIn.open(urls.app);
    await expect(signIn.email()).toBeVisible();
    await signIn.submitEmail('not-an-email');

    await expect(page.getByText(/invalid|correct email|enter a valid/i).first()).toBeVisible({
      timeout: 8_000,
    });
  });
});

test.describe('Help center', () => {
  test('search is available for self-serve support', async ({ help }) => {
    await story({
      epic: 'Public website',
      feature: 'Help center',
      story: 'Visitor can search articles',
    });

    await help.open(urls.help);
    await expect(help.heading()).toContainText(/how can we help/i);
    await expect(help.search()).toBeVisible();
  });
});
