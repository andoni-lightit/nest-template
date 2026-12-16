import { TestCommand } from '@/common/commands/test.command';
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TestCronTask {
  private readonly logger = new Logger(TestCronTask.name);

  constructor(private readonly testCommand: TestCommand) {}

  @Cron(CronExpression.EVERY_MINUTE)
  handleCron() {
    this.logger.log('Cron job running every minute...');
    this.logger.log(`Current time: ${new Date().toISOString()}`);

    void this.testCommand.run([], { test: true, message: 'Hello, world!' });
  }
}
