import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { SentryModule } from '@sentry/nestjs/setup';
import { CommandsModule } from '@/common/commands/commands.module';
import { TestCronTask } from './tasks/test-cron.task';

@Module({
  imports: [ScheduleModule.forRoot(), SentryModule.forRoot(), CommandsModule],
  exports: [TestCronTask],
  providers: [TestCronTask],
})
export class CronSchedulerModule {}
