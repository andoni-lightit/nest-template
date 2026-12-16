import { Injectable, Inject, Logger } from '@nestjs/common';
import { QUEUE_DRIVER } from '@/apps/queue-worker/queue/queue.module';
import { QUEUE_NAME } from '@/config/queue.config';
import { BaseJob } from '@/apps/queue-worker/queue/base/base-job';
import { IQueueDriver } from '@/apps/queue-worker/queue/interfaces/queue-driver.interface';

export interface TestJobPayload {
  test: string;
}

@Injectable()
export class TestJob extends BaseJob<TestJobPayload> {
  private readonly logger = new Logger(TestJob.name);

  readonly jobName = 'test-job';
  readonly queueName = QUEUE_NAME;

  constructor(@Inject(QUEUE_DRIVER) queueDriver: IQueueDriver) {
    super(queueDriver);
  }

  async handle(data: TestJobPayload): Promise<void> {
    this.logger.log(`Processing TestJob with data: ${JSON.stringify(data)}`);

    await new Promise((resolve) => setTimeout(resolve, 5000));

    this.logger.log(`TestJob completed successfully`);
  }
}
