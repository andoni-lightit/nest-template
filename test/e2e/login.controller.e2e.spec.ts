import { Test, TestingModule } from '@nestjs/testing';
import { LoginAction } from '@common/domains/auth/actions/login.action';
import { LoginController } from '@api/modules/auth/controllers/login.controller';

describe('LoginController', () => {
  let controller: LoginController;

  const mockLoginAction = {
    execute: jest.fn(),
  } as unknown as LoginAction;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LoginController],
      providers: [
        {
          provide: LoginAction,
          useValue: mockLoginAction,
        },
      ],
    }).compile();

    controller = module.get<LoginController>(LoginController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
