import { expect, story, test } from '../../src/fixtures';

test.describe('Public HTTP contracts', () => {
  test('developer docs and help center respond', async ({ publicApi }) => {
    await story({
      epic: 'API',
      feature: 'Public docs',
      story: 'Help and developer portals are up',
      severity: 'normal',
    });

    await publicApi.expectDocsUp();
    await publicApi.expectHelpUp();
  });

  test('integration API rejects anonymous project list', async ({ publicApi }) => {
    await story({
      epic: 'API',
      feature: 'Authorization',
      story: 'Unauthenticated GET /project/list is 401 or 403',
      severity: 'critical',
    });

    await publicApi.expectProjectListUnauthorized();
  });
});
