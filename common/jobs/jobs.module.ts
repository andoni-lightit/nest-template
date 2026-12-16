import { Module } from '@nestjs/common';
import { QueueModule } from '@/apps/queue-worker/queue/queue.module';
import { DispatcherModule } from '@/apps/queue-worker/queue/dispatcher/dispatcher.module';
import { TestJob } from './test.job';

@Module({
  imports: [QueueModule, DispatcherModule],
  providers: [TestJob],
  exports: [TestJob, DispatcherModule],
})
export class JobsModule {}
