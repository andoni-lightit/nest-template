import {
  ClassSerializerInterceptor,
  HttpStatus,
  INestApplication,
  ValidationPipe,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AuthModule } from '@api/auth/auth.module';
import { HttpExceptionFilter } from '@api/filters/http-exception.filter';
import { TransformInterceptor } from '@api/interceptors/transform.interceptor';
import { LoginAction } from '@common/domains/auth/actions/login.action';
import { User } from '@common/domains/users/domain/user.entity';
import { appConfig } from '@config/app.config';

const buildUser = (id: number): User =>
  Object.assign(new User(), {
    id,
    name: `user${id}`,
    email: `user${id}@example.com`,
    password: `hash${id}`,
    created_at: new Date('2026-01-01T00:00:00.000Z'),
    updated_at: new Date('2026-01-01T00:00:00.000Z'),
  });

const serializedUser = {
  id: 1,
  name: 'user1',
  email: 'user1@example.com',
  created_at: '2026-01-01T00:00:00.000Z',
  updated_at: '2026-01-01T00:00:00.000Z',
};

describe('User account access', () => {
  let app: INestApplication<App>;
  let authorization: string;
  let saveSpy: jest.SpyInstance;

  beforeAll(async () => {
    process.env.JWT_SECRET_KEY = 'test-secret';

    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
        AuthModule,
      ],
    })
      .overrideProvider(getRepositoryToken(User))
      .useValue({})
      .compile();

    app = module.createNestApplication();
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
    app.useGlobalFilters(new HttpExceptionFilter());

    await app.init();

    const { accessToken } = app
      .get(LoginAction, { strict: false })
      .execute({ sub: 1, name: 'user1', email: 'user1@example.com' });
    authorization = `Bearer ${accessToken}`;
  });

  beforeEach(() => {
    const users = [buildUser(1), buildUser(2)];

    jest.spyOn(User, 'getRepository').mockReturnValue({
      metadata: { primaryColumns: [{ propertyName: 'id', type: Number }] },
    } as unknown as Repository<User>);
    jest
      .spyOn(User, 'findOne')
      .mockImplementation((options: FindOneOptions<User>) => {
        const { id } = options.where as FindOptionsWhere<User>;

        return Promise.resolve(users.find((user) => user.id === id) ?? null);
      });
    jest.spyOn(User, 'find').mockResolvedValue(users);
    jest.spyOn(User, 'existsBy').mockResolvedValue(false);
    saveSpy = jest.spyOn(User.prototype, 'save').mockImplementation(function (
      this: User,
    ) {
      return Promise.resolve(this);
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  it.each([
    ['get', '/api/auth/me'],
    ['get', '/api/users'],
    ['get', '/api/users/1'],
    ['patch', '/api/users/1'],
  ] as const)('%s %s should require a token', async (method, path) => {
    await request(app.getHttpServer())[method](path).expect(401);
  });

  it.each(['/api/auth/me', '/api/users/1'])(
    'GET %s should return the full authenticated user without the password',
    async (path) => {
      const response = await request(app.getHttpServer())
        .get(path)
        .set('Authorization', authorization)
        .expect(200);

      expect(response.body).toEqual({ data: serializedUser });
    },
  );

  it('GET /api/users should return every user to an authenticated user', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/users')
      .set('Authorization', authorization)
      .expect(200);

    expect(response.body).toMatchObject({ data: [{ id: 1 }, { id: 2 }] });
  });

  it('PATCH /api/users/:id should update the authenticated user', async () => {
    const response = await request(app.getHttpServer())
      .patch('/api/users/1')
      .set('Authorization', authorization)
      .send({ name: 'newname' })
      .expect(200);

    expect(response.body).toEqual({
      data: { ...serializedUser, name: 'newname' },
    });
    expect(saveSpy).toHaveBeenCalledTimes(1);
  });

  it.each(['get', 'patch'] as const)(
    "%s /api/users/:id should answer another user's id like a nonexistent one",
    async (method) => {
      const send = (id: number) =>
        request(app.getHttpServer())
          [method](`/api/users/${id}`)
          .set('Authorization', authorization)
          .send({ name: 'newname' })
          .expect(404);

      const otherUser = await send(2);
      const nonexistent = await send(999);

      expect(otherUser.body).toEqual({
        errorCode: 'entity_not_found',
        message: 'User not found',
      });
      expect(otherUser.body).toEqual(nonexistent.body);
    },
  );

  it('POST /api/users should stay public', async () => {
    await request(app.getHttpServer())
      .post('/api/users')
      .send({
        name: 'newuser',
        email: 'newuser@example.com',
        password: 'Str0ng!Password',
      })
      .expect(201);
  });
});
