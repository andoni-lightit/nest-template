import { CommandFactory } from 'nest-commander';
import { CommandsModule } from '@common/commands/commands.module';

async function bootstrap() {
  await CommandFactory.run(CommandsModule);
}

void bootstrap();
