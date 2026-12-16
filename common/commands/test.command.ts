import { Command, CommandRunner, Option } from 'nest-commander';
import { Injectable } from '@nestjs/common';

@Command({
  name: 'test',
  description: 'A test command to demonstrate nest-commander functionality',
})
@Injectable()
export class TestCommand extends CommandRunner {
  @Option({
    flags: '-t, --test',
    description: 'A test option',
  })
  parseTest(): boolean {
    return true;
  }

  @Option({
    flags: '-m, --message <value>',
    description: 'A message option',
  })
  parseMessage(value: string): string {
    return value;
  }

  async run(
    passedParams: string[],
    options?: Record<string, any>,
  ): Promise<void> {
    console.log('Running TestCommand...');

    await new Promise((resolve) => setTimeout(resolve, 5000));

    console.log('TestCommand executed successfully!');
    console.log('Passed parameters:', passedParams);
    console.log('Options:', options);
  }
}
