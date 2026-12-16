import { Logger } from '@nestjs/common';
import * as PgBoss from 'pg-boss';
import { QueueOptions } from 'bullmq';
import { IQueueDriver } from '../interfaces/queue-driver.interface';
import { QueueDriverType } from '@common/types/queue.types';
import { QueueConfig } from '@common/types/queue.types';

import { PgBossDriver } from '../drivers/pg-boss.driver';
import { BullMQDriver } from '../drivers/bull-mq.driver';

export class QueueDriverFactory {
  private static readonly logger = new Logger(QueueDriverFactory.name);

  /**
   * Create a queue driver instance based on the provided configuration
   * @param config - Queue configuration
   * @returns Instance of the selected queue driver
   */
  static create(config: QueueConfig): IQueueDriver {
    this.logger.log(`Creating queue driver: ${config.driver}`);

    switch (config.driver) {
      case QueueDriverType.DATABASE:
        return new PgBossDriver(config.connection as PgBoss.ConstructorOptions);

      case QueueDriverType.REDIS:
        return new BullMQDriver(config.connection as QueueOptions);

      default:
        throw new Error(`Unsupported queue driver: ${config.driver as string}`);
    }
  }
}
