export const chatbotConfig = {
  get apiKey(): string {
    return process.env.GEMINI_API_KEY?.trim() ?? '';
  },
  get model(): string {
    return process.env.GEMINI_MODEL?.trim() || 'gemini-3.6-flash';
  },
  get timeoutMs(): number {
    return Number.parseInt(process.env.GEMINI_TIMEOUT_MS ?? '30000', 10);
  },
};
