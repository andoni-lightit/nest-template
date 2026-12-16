import * as PgBoss from 'pg-boss';

export enum QueueDriverType {
  DATABASE = 'database',
  REDIS = 'redis',
}

export interface QueueConfig {
  driver: QueueDriverType;
  defaultQueue: string;
  connection: PgBoss.ConstructorOptions | Record<string, any>;
}
