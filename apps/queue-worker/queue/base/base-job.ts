import { Injectable } from '@nestjs/common';
import { IJob } from '../interfaces/job.interface';
import { IQueueDriver } from '../interfaces/queue-driver.interface';

@Injectable()
export abstract class BaseJob<T = any> implements IJob<T> {
  abstract readonly jobName: string;
  abstract readonly queueName: string;

  constructor(protected readonly queueDriver: IQueueDriver) {}

  /**
   * @param data - The job payload
   */
  abstract handle(data: T): Promise<void>;
}
