import { plainToInstance } from 'class-transformer';
import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateIf,
  validateSync,
} from 'class-validator';

export const ENVIRONMENTS = {
  LOCAL: 'local',
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
} as const;

export type Environment = (typeof ENVIRONMENTS)[keyof typeof ENVIRONMENTS];

export class EnvironmentVariables {
  @IsIn(Object.values(ENVIRONMENTS))
  NODE_ENV: Environment;

  @IsNumber()
  @IsOptional()
  PORT?: number;

  @IsString()
  @IsOptional()
  API_PREFIX?: string;

  @IsString()
  @IsOptional()
  CORS_ORIGIN?: string;

  @IsString()
  @IsNotEmpty()
  DB_HOST: string;

  @IsNumber()
  @IsOptional()
  DB_PORT?: number;

  @IsString()
  @IsNotEmpty()
  DB_USERNAME: string;

  @IsString()
  @IsNotEmpty()
  DB_PASSWORD: string;

  @IsString()
  @IsNotEmpty()
  DB_DATABASE: string;

  @IsString()
  @IsOptional()
  QUEUE_DRIVER?: string;

  @IsString()
  @IsOptional()
  QUEUE_NAME?: string;

  @IsString()
  @IsOptional()
  REDIS_HOST?: string;

  @IsNumber()
  @IsOptional()
  REDIS_PORT?: number;

  @IsString()
  @IsOptional()
  REDIS_PASSWORD?: string;

  @IsString()
  @IsOptional()
  SWAGGER_TITLE?: string;

  @IsString()
  @IsOptional()
  SWAGGER_DESCRIPTION?: string;

  @IsString()
  @IsOptional()
  SWAGGER_VERSION?: string;

  @IsString()
  @IsOptional()
  SWAGGER_PATH?: string;

  @ValidateIf(
    (o: EnvironmentVariables) => o.NODE_ENV === ENVIRONMENTS.DEVELOPMENT,
  )
  @IsString()
  @IsNotEmpty()
  SWAGGER_USERNAME?: string;

  @ValidateIf(
    (o: EnvironmentVariables) => o.NODE_ENV === ENVIRONMENTS.DEVELOPMENT,
  )
  @IsString()
  @IsNotEmpty()
  SWAGGER_PASSWORD?: string;

  @IsString()
  @IsNotEmpty()
  JWT_SECRET_KEY?: string;

  @IsString()
  @IsNotEmpty()
  JWT_EXPIRATION?: string;

  @IsNumber()
  @IsOptional()
  APP_RATE_LIMIT_TTL?: number;

  @IsNumber()
  @IsOptional()
  APP_RATE_LIMIT?: number;

  @IsNumber()
  @IsOptional()
  BCRYPT_SALT_ROUNDS?: number;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((error) => {
        const constraints = error.constraints
          ? Object.values(error.constraints).join(', ')
          : 'Unknown error';
        return `${error.property}: ${constraints}`;
      })
      .join('\n');

    throw new Error(`Configuration validation failed:\n${errorMessages}`);
  }

  return validatedConfig;
}
