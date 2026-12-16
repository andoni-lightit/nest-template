import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiscoveryModule } from '@nestjs/core';
import { config } from '@config/datasource.config';
import { SentryModule } from '@sentry/nestjs/setup';
import { QueueModule } from '@/apps/queue-worker/queue/queue.module';
import { JobsModule } from '@/common/jobs/jobs.module';
import { QueueWorkerService } from './queue-worker.service';

@Module({
  imports: [
    TypeOrmModule.forRoot(config),
    SentryModule.forRoot(),
    QueueModule,
    JobsModule,
    DiscoveryModule,
  ],
  providers: [QueueWorkerService],
  exports: [QueueWorkerService],
})
export class QueueWorkerModule {}
