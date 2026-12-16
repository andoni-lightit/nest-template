import { Injectable, Logger } from '@nestjs/common';
import { Queue, Worker, QueueOptions, Job } from 'bullmq';
import { IQueueDriver } from '../interfaces/queue-driver.interface';

@Injectable()
export class BullMQDriver implements IQueueDriver {
  private readonly logger = new Logger(BullMQDriver.name);
  private queues: Map<string, Queue> = new Map();
  private workers: Map<string, Worker> = new Map();
  private handlers: Map<string, Map<string, (data: any) => Promise<void>>> =
    new Map();
  private connected = false;

  constructor(private readonly config: QueueOptions) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async connect(): Promise<void> {
    if (this.connected) {
      this.logger.warn('BullMQ is already connected');
      return;
    }

    this.connected = true;
    this.logger.log('BullMQ driver connected successfully');

    for (const [queueName, jobHandlers] of this.handlers.entries()) {
      for (const [jobName, handler] of jobHandlers.entries()) {
        this.createWorker(queueName, jobName, handler);
      }
    }
  }

  async dispatch<T = any>(
    queueName: string,
    jobName: string,
    data: T,
  ): Promise<void> {
    if (!this.connected) {
      throw new Error('BullMQ is not connected. Call connect() first.');
    }

    const queue = this.getOrCreateQueue(queueName);

    await queue.add(jobName, data);

    this.logger.debug(
      `Job "${jobName}" dispatched to queue "${queueName}" with data: ${JSON.stringify(data)}`,
    );
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async registerHandler<T = any>(
    queueName: string,
    jobName: string,
    handler: (data: T) => Promise<void>,
  ): Promise<void> {
    if (!this.handlers.has(queueName)) {
      this.handlers.set(queueName, new Map());
    }
    this.handlers.get(queueName)!.set(jobName, handler);

    if (this.connected) {
      this.createWorker(queueName, jobName, handler);
    }
  }

  async disconnect(): Promise<void> {
    for (const worker of this.workers.values()) {
      await worker.close();
    }
    this.workers.clear();

    for (const queue of this.queues.values()) {
      await queue.close();
    }
    this.queues.clear();

    this.connected = false;
    this.logger.log('BullMQ driver disconnected');
  }

  private getOrCreateQueue(queueName: string): Queue {
    if (!this.queues.has(queueName)) {
      const queue = new Queue(queueName, this.config);
      this.queues.set(queueName, queue);
      this.logger.log(`Queue "${queueName}" created`);
    }
    return this.queues.get(queueName)!;
  }

  private createWorker<T = any>(
    queueName: string,
    jobName: string,
    handler: (data: T) => Promise<void>,
  ): void {
    const workerKey = `${queueName}:${jobName}`;

    if (this.workers.has(workerKey)) {
      this.logger.warn(`Worker for "${workerKey}" already exists`);
      return;
    }

    const worker = new Worker(
      queueName,
      async (job: Job<T>) => {
        if (job.name === jobName) {
          this.logger.log(
            `Processing job "${jobName}" from queue "${queueName}"`,
          );

          await handler(job.data);
        }
      },
      this.config,
    );

    this.workers.set(workerKey, worker);
    this.logger.log(
      `Worker registered for job "${jobName}" in queue "${queueName}"`,
    );
  }
}
