import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { appConfig, normalizeOrigin } from './config';

try {
  process.loadEnvFile();
} catch (error) {
  const code = error instanceof Error && 'code' in error ? error.code : undefined;
  if (code !== 'ENOENT') throw error;
}

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  const allowedOrigins = appConfig.corsOrigins;

  app.setGlobalPrefix('api/v1');
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0) return callback(null, true);

      const normalizedOrigin = normalizeOrigin(origin);
      if (normalizedOrigin && allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      logger.warn(
        `CORS rejected origin: ${origin}. Allowed origins: ${allowedOrigins.join(', ') || '(all)'}`,
      );
      return normalizedOrigin
        ? callback(new Error(`Origin ${origin} is not allowed by CORS`), false)
        : callback(new Error('Invalid request origin'), false);
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type,Authorization,Accept,Origin,X-Requested-With',
    optionsSuccessStatus: 204,
  });
  app.enableShutdownHooks();

  await app.listen(appConfig.port);
}
void bootstrap();
