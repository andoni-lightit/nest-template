import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class LoginAction {
  constructor(private readonly jwtService: JwtService) {}

  execute(payload: { name: string; email: string; sub: number }): {
    accessToken: string;
  } {
    return { accessToken: this.jwtService.sign(payload) };
  }
}
