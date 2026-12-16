import {
  Module,
  Global,
  OnModuleInit,
  OnModuleDestroy,
  Inject,
} from '@nestjs/common';
import { IQueueDriver } from './interfaces/queue-driver.interface';
import { QueueDriverFactory } from './factories/queue-driver.factory';
import { queueConfig } from '@/config/queue.config';

export const QUEUE_DRIVER = Symbol('QUEUE_DRIVER');

@Global()
@Module({
  providers: [
    {
      provide: QUEUE_DRIVER,
      useFactory: () => {
        return QueueDriverFactory.create(queueConfig);
      },
    },
  ],
  exports: [QUEUE_DRIVER],
})
export class QueueModule implements OnModuleInit, OnModuleDestroy {
  constructor(
    @Inject(QUEUE_DRIVER) private readonly queueDriver: IQueueDriver,
  ) {}

  async onModuleInit() {
    await this.queueDriver.connect();
  }

  async onModuleDestroy() {
    await this.queueDriver.disconnect();
  }
}
