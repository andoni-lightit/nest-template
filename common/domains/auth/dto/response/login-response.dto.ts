import { Expose } from 'class-transformer';

export class LoginResponseDto {
  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  @Expose()
  accessToken: string;
}
