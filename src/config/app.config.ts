export const appConfig = {
  get port(): number {
    return Number.parseInt(process.env.PORT ?? '3000', 10);
  },
  get corsOrigins(): string[] {
    return parseCorsOrigins(process.env.CORS_ORIGINS);
  },
};

export function parseCorsOrigins(value: string | undefined): string[] {
  const rawValue = value?.trim();
  if (!rawValue) return [];

  let values: unknown[];
  if (rawValue.startsWith('[')) {
    try {
      const parsed = JSON.parse(rawValue) as unknown;
      values = Array.isArray(parsed) ? parsed : [];
    } catch {
      values = rawValue.split(',');
    }
  } else {
    values = rawValue.split(',');
  }

  return [
    ...new Set(values.map(normalizeOrigin).filter((origin): origin is string => Boolean(origin))),
  ];
}

export function normalizeOrigin(value: unknown): string | null {
  if (typeof value !== 'string') return null;

  const cleaned = value.trim().replace(/^["']|["']$/g, '');
  if (!cleaned) return null;

  try {
    return new URL(cleaned).origin;
  } catch {
    return cleaned.replace(/\/$/, '');
  }
}
