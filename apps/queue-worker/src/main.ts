import '@/config/sentry';

import { NestFactory } from '@nestjs/core';
import { QueueWorkerModule } from './queue-worker.module';
import { QueueWorkerService } from './queue-worker.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(QueueWorkerModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });

  app.enableShutdownHooks();

  const queueWorkerService = app.get(QueueWorkerService);
  await queueWorkerService.initializeQueueWorker();
}

void bootstrap();
