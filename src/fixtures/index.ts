import { test as base } from '@playwright/test';
import { allure } from 'allure-playwright';
import { PublicApi } from '../api/public-api';
import { urls } from '../config';
import {
  CareersPage,
  HelpPage,
  HomePage,
  PricingPage,
  SignInPage,
} from '../pages';

type AppFixtures = {
  home: HomePage;
  pricing: PricingPage;
  careers: CareersPage;
  signIn: SignInPage;
  help: HelpPage;
  publicApi: PublicApi;
};

export const test = base.extend<AppFixtures>({
  home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  pricing: async ({ page }, use) => {
    await use(new PricingPage(page));
  },
  careers: async ({ page }, use) => {
    await use(new CareersPage(page));
  },
  signIn: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  help: async ({ page }, use) => {
    await use(new HelpPage(page));
  },
  publicApi: async ({ request }, use) => {
    await use(new PublicApi(request));
  },
});

export { expect } from '@playwright/test';

export async function story(params: {
  epic: string;
  feature: string;
  story: string;
  severity?: 'blocker' | 'critical' | 'normal' | 'minor';
}): Promise<void> {
  await allure.epic(params.epic);
  await allure.feature(params.feature);
  await allure.story(params.story);
  await allure.owner('Stanislav Vasenkov');
  await allure.tag('smartcat');
  await allure.tag('ai-first-qa');
  await allure.severity(params.severity ?? 'normal');
  await allure.link(urls.marketing, 'Marketing site');
}
