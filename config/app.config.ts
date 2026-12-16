import { ConfigType, registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  environment: process.env.NODE_ENV,
  apiPrefix: process.env.API_PREFIX || 'api',
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  },
  swagger: {
    title: process.env.SWAGGER_TITLE || 'API Documentation',
    description: process.env.SWAGGER_DESCRIPTION || 'API Documentation',
    version: process.env.SWAGGER_VERSION || '1.0',
    path: process.env.SWAGGER_PATH || 'api-docs',
    username: process.env.SWAGGER_USERNAME,
    password: process.env.SWAGGER_PASSWORD,
  },
  jwt: {
    secret: process.env.JWT_SECRET_KEY!,
    expiresIn: parseInt(process.env.JWT_EXPIRATION ?? '3600', 10),
  },
  rateLimit: {
    ttl: parseInt(process.env.APP_RATE_LIMIT_TTL ?? '60000', 10),
    limit: parseInt(process.env.APP_RATE_LIMIT ?? '130', 10),
  },
  bcrypt: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10),
  },
}));

export type AppConfigType = ConfigType<typeof appConfig>;
