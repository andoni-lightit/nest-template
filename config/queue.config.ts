import * as PgBoss from 'pg-boss';

import { QueueDriverType } from '@common/types/queue.types';
import { QueueConfig } from '@common/types/queue.types';

export const pgBossConfig: PgBoss.ConstructorOptions = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  schema: 'public',
  max: 10,
  application_name: 'nest-queue-worker',
};

export const bullMQConfig = {
  connection: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
    password: process.env.REDIS_PASSWORD,
  },
};

export const queueConfig: QueueConfig = {
  driver:
    (process.env.QUEUE_DRIVER as QueueDriverType) || QueueDriverType.DATABASE,
  defaultQueue: process.env.QUEUE_NAME || 'app-queue',
  connection:
    process.env.QUEUE_DRIVER === QueueDriverType.REDIS
      ? bullMQConfig
      : pgBossConfig,
};

export const QUEUE_NAME = process.env.QUEUE_NAME || 'app-queue';
