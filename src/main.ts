import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { mkdir } from 'node:fs/promises';

async function bootstrap() {
  await mkdir('data', { recursive: true });

  const app = await NestFactory.create(AppModule);

  // DTOs contain validation decorators, so invalid input should be rejected.
  // Authentication is handled by the task controller.
  await app.listen(3000);
}
bootstrap();
