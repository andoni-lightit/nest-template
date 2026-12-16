import { Injectable, Logger } from '@nestjs/common';
import * as PgBoss from 'pg-boss';
import { IQueueDriver } from '../interfaces/queue-driver.interface';

@Injectable()
export class PgBossDriver implements IQueueDriver {
  private readonly logger = new Logger(PgBossDriver.name);
  private boss: PgBoss | null = null;
  private handlers: Map<string, Map<string, (data: any) => Promise<void>>> =
    new Map();

  constructor(private readonly config: PgBoss.ConstructorOptions) {}

  async connect(): Promise<void> {
    if (this.boss) {
      this.logger.warn('PgBoss is already connected');
      return;
    }

    this.boss = new PgBoss(this.config);
    await this.boss.start();
    this.logger.log('PgBoss driver connected successfully');

    for (const [queueName, jobHandlers] of this.handlers.entries()) {
      await this.ensureQueueExists(queueName);
      for (const [jobName, handler] of jobHandlers.entries()) {
        await this.registerWorker(queueName, jobName, handler);
      }
    }
  }

  async dispatch<T = any>(
    queueName: string,
    jobName: string,
    data: T,
  ): Promise<void> {
    if (!this.boss) {
      throw new Error('PgBoss is not connected. Call connect() first.');
    }

    await this.ensureQueueExists(queueName);
    await this.boss.send(queueName, data as object, {
      singletonKey: jobName,
    });

    this.logger.debug(
      `Job "${jobName}" dispatched to queue "${queueName}" with data: ${JSON.stringify(data)}`,
    );
  }

  async registerHandler<T = any>(
    queueName: string,
    jobName: string,
    handler: (data: T) => Promise<void>,
  ): Promise<void> {
    if (!this.handlers.has(queueName)) {
      this.handlers.set(queueName, new Map());
    }
    this.handlers.get(queueName)!.set(jobName, handler);

    if (this.boss) {
      await this.ensureQueueExists(queueName);
      await this.registerWorker(queueName, jobName, handler);
    }
  }

  async disconnect(): Promise<void> {
    if (this.boss) {
      await this.boss.stop();
      this.boss = null;
      this.logger.log('PgBoss driver disconnected');
    }
  }

  private async ensureQueueExists(queueName: string): Promise<void> {
    if (!this.boss) return;

    const queue = await this.boss.getQueue(queueName);
    if (!queue) {
      await this.boss.createQueue(queueName);
      this.logger.log(`Queue "${queueName}" created`);
    }
  }

  private async registerWorker<T = any>(
    queueName: string,
    jobName: string,
    handler: (data: T) => Promise<void>,
  ): Promise<void> {
    if (!this.boss) return;

    await this.boss.work(queueName, async (jobs) => {
      const jobArray = Array.isArray(jobs) ? jobs : [jobs];

      for (const job of jobArray) {
        this.logger.log(
          `Processing job "${jobName}" from queue "${queueName}"`,
        );
        await handler(job.data as T);
      }
    });

    this.logger.log(
      `Worker registered for job "${jobName}" in queue "${queueName}"`,
    );
  }
}
