import { Injectable, Logger, Inject } from '@nestjs/common';
import { DiscoveryService } from '@nestjs/core';
import { IQueueDriver } from '@/apps/queue-worker/queue/interfaces/queue-driver.interface';
import { QUEUE_DRIVER } from '@/apps/queue-worker/queue/queue.module';
import { BaseJob } from '@/apps/queue-worker/queue/base/base-job';

@Injectable()
export class QueueWorkerService {
  private readonly logger = new Logger(QueueWorkerService.name);

  constructor(
    @Inject(QUEUE_DRIVER) private readonly queueDriver: IQueueDriver,
    private readonly discoveryService: DiscoveryService,
  ) {}

  async initializeQueueWorker(): Promise<void> {
    this.logger.log('Initializing queue worker...');

    await this.registerJobHandlers();

    this.logger.log('Queue worker initialized and ready to process jobs');
  }

  private async registerJobHandlers(): Promise<void> {
    const providers = this.discoveryService.getProviders();
    const jobs = providers
      .filter((wrapper) => wrapper.instance instanceof BaseJob)
      .map((wrapper) => wrapper.instance as BaseJob);

    this.logger.log(`Found ${jobs.length} job(s) to register`);

    for (const job of jobs) {
      this.logger.log(
        `Registering job: ${job.jobName} on queue: ${job.queueName}`,
      );
      await this.queueDriver.registerHandler(
        job.queueName,
        job.jobName,
        job.handle.bind(job),
      );
    }

    this.logger.log(`Successfully registered ${jobs.length} job handler(s)`);
  }
}
