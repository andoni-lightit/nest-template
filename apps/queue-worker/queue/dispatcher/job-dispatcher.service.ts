import { Injectable, Inject } from '@nestjs/common';
import { IQueueDriver } from '../interfaces/queue-driver.interface';
import { QUEUE_DRIVER } from '../queue.module';
import { BaseJob } from '../base/base-job';

@Injectable()
export class JobDispatcher {
  constructor(
    @Inject(QUEUE_DRIVER) private readonly queueDriver: IQueueDriver,
  ) {}

  /**
   * Dispatch a job instance with the provided data
   * @param job - The job instance to dispatch
   * @param data - The job payload
   */
  dispatch<T>(job: BaseJob<T>, data: T): void {
    void this.queueDriver.dispatch(job.queueName, job.jobName, data);
  }
}
