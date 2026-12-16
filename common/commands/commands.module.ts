import { Module } from '@nestjs/common';
import { TestCommand } from './test.command';

@Module({
  providers: [TestCommand],
  exports: [TestCommand],
})
export class CommandsModule {}
