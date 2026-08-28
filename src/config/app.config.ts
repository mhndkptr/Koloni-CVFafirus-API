export const appConfig = {
  get port(): number {
    return Number.parseInt(process.env.PORT ?? '3000', 10);
  },
  get corsOrigins(): string[] {
    return (process.env.CORS_ORIGINS ?? '')
      .split(',')
      .map((origin) => origin.trim().replace(/\/$/, ''))
      .filter(Boolean);
  },
};
