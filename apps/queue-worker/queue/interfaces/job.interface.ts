export interface IJob<T = any> {
  jobName: string;

  queueName: string;

  handle(data: T): Promise<void>;
}
