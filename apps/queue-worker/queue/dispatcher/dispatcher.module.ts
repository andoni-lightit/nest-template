import { Module } from '@nestjs/common';
import { JobDispatcher } from './job-dispatcher.service';
import { QueueModule } from '../queue.module';

@Module({
  imports: [QueueModule],
  providers: [JobDispatcher],
  exports: [JobDispatcher],
})
export class DispatcherModule {}
