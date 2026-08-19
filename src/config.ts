export const urls = {
  marketing: process.env.MARKETING_URL ?? 'https://www.smartcat.com',
  app: process.env.APP_URL ?? 'https://smartcat.com',
  api: process.env.API_URL ?? 'https://smartcat.ai',
  help: process.env.HELP_URL ?? 'https://help.smartcat.com',
  devs: process.env.DEVS_URL ?? 'https://developers.smartcat.com',
} as const;

export const joinUrl = (base: string, path: string): string =>
  new URL(path, base.endsWith('/') ? base : `${base}/`).toString();
