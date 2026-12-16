import { ModelNotFoundException } from '@/common/exceptions/http/model-not-found.exception';
import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { BaseEntity, FindOptionsWhere } from 'typeorm';

type EntityClass<T extends BaseEntity> = typeof BaseEntity & (new () => T);

@Injectable()
export class BindModelPipe implements PipeTransform {
  constructor(private readonly model: EntityClass<BaseEntity>) {}

  async transform(value: string) {
    const metadata = this.model.getRepository().metadata;
    const primaryColumn = metadata.primaryColumns[0];

    if (!primaryColumn) {
      throw new BadRequestException('Primary key not found');
    }

    const primaryKeyName = primaryColumn.propertyName;
    const primaryKeyType = primaryColumn.type;

    const entity = await this.model.findOne({
      where: {
        [primaryKeyName]:
          primaryKeyType === 'int' || primaryKeyType === Number
            ? Number(value)
            : value,
      } as FindOptionsWhere<BaseEntity>,
    });

    if (!entity) {
      throw new ModelNotFoundException(`${this.model.name} not found`);
    }

    return entity;
  }
}
