import '@/config/sentry';

import { NestFactory } from '@nestjs/core';
import { CronSchedulerModule } from './cron-scheduler.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(CronSchedulerModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });

  app.enableShutdownHooks();

  const logger = new Logger('CronSchedulerBootstrap');
  logger.log('Cron Scheduler started');
}
void bootstrap();
