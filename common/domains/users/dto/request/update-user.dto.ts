export class UpdateUserDto {
  readonly name?: string;
  readonly email?: string;
  readonly password?: string;

  constructor(data: { name?: string; email?: string; password?: string }) {
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
  }
}
