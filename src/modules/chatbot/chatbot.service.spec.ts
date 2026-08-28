import { BadGatewayException, BadRequestException, ServiceUnavailableException } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';

describe('ChatbotService', () => {
  const originalApiKey = process.env.GEMINI_API_KEY;
  const originalFetch = global.fetch;
  const service = new ChatbotService();

  afterEach(() => {
    if (originalApiKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalApiKey;
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('rejects an empty message', async () => {
    await expect(service.chat({ message: '   ' })).rejects.toBeInstanceOf(BadRequestException);
  });

  it('reports a missing API key', async () => {
    delete process.env.GEMINI_API_KEY;
    await expect(service.chat({ message: 'Halo' })).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });

  it('returns the generated answer', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: 'Halo dari Fafirus Assistant' }] } }],
      }),
    });

    await expect(service.chat({ message: 'Halo' })).resolves.toEqual({
      answer: 'Halo dari Fafirus Assistant',
    });
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('maps an unsuccessful Gemini response to a gateway error', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 429 });
    await expect(service.chat({ message: 'Halo' })).rejects.toBeInstanceOf(BadGatewayException);
  });
});
