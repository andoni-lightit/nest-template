import { Param } from '@nestjs/common';
import { BaseEntity } from 'typeorm';
import { BindModelPipe } from '../pipes/bind-model.pipe';

type EntityClass<T extends BaseEntity> = typeof BaseEntity & (new () => T);

/**
 * Parameter decorator that automatically loads an entity from the database
 * based on the 'id' route parameter.
 *
 * @example
 * ```typescript
 * @Get(':id')
 * findOne(@BindModel(User) user: User) {
 *   return user;
 * }
 *
 * @Patch(':id')
 * update(@BindModel(User) user: User, @Body() updateDto: UpdateUserDto) {
 *   return this.usersService.update(user, updateDto);
 * }
 * ```
 */
export const BindModel = (
  model: EntityClass<BaseEntity>,
  param: string = 'id',
) => {
  return Param(param, new BindModelPipe(model));
};
