export interface IQueueDriver {
  connect(): Promise<void>;

  dispatch<T = any>(queueName: string, jobName: string, data: T): Promise<void>;

  /**
   * Register a job handler for processing
   * @param queueName - The name of the queue
   * @param jobName - The name of the job
   * @param handler - The function to process the job
   */
  registerHandler<T = any>(
    queueName: string,
    jobName: string,
    handler: (data: T) => Promise<void>,
  ): Promise<void>;

  disconnect(): Promise<void>;
}
