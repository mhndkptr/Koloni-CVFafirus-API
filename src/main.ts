import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { appConfig } from './config';

try {
  process.loadEnvFile();
} catch (error) {
  const code = error instanceof Error && 'code' in error ? error.code : undefined;
  if (code !== 'ENOENT') throw error;
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const allowedOrigins = appConfig.corsOrigins;

  app.setGlobalPrefix('api/v1');
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0) return callback(null, true);

      const normalizedOrigin = origin.trim().replace(/\/$/, '');
      return allowedOrigins.includes(normalizedOrigin)
        ? callback(null, true)
        : callback(new Error(`Origin ${origin} is not allowed by CORS`), false);
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
  app.enableShutdownHooks();

  await app.listen(appConfig.port);
}
void bootstrap();
