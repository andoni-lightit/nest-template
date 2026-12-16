import '@/config/sentry';

import { NestFactory, Reflector } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import {
  ClassSerializerInterceptor,
  ValidationPipe,
  HttpStatus,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfigType } from '@config/app.config';
import { TransformInterceptor } from './interceptors/transform.interceptor';
import * as passport from 'passport';
import { ENVIRONMENTS } from '@/config/env.validation';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const appConfig = configService.getOrThrow<AppConfigType>('app');
  const reflector = app.get(Reflector);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
    }),
  );

  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(reflector, {
      excludeExtraneousValues: true,
    }),
    new TransformInterceptor(reflector),
  );

  app.enableCors({
    origin: appConfig.cors.origin,
    credentials: appConfig.cors.credentials,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Accept, Authorization',
  });

  const swaggerEnabledEnvs = [ENVIRONMENTS.LOCAL, ENVIRONMENTS.DEVELOPMENT];

  if (swaggerEnabledEnvs.some((env) => env === appConfig.environment)) {
    if (appConfig.environment !== ENVIRONMENTS.LOCAL) {
      app.use(
        [`/${appConfig.swagger.path}`, `/${appConfig.swagger.path}-json`],
        passport.authenticate('basic', { session: false }),
      );
    }

    const config = new DocumentBuilder()
      .setTitle(appConfig.swagger.title)
      .setDescription(appConfig.swagger.description)
      .setVersion(appConfig.swagger.version)
      .addTag('light-it')
      .build();

    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(appConfig.swagger.path, app, documentFactory);
  }

  await app.listen(appConfig.port);
}

void bootstrap();
