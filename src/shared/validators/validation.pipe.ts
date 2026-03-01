import { HttpStatus, Injectable, PipeTransform } from '@nestjs/common';
import { fromError } from 'zod-validation-error';
import { z } from 'zod/v4';
import { CustomException } from '../exception';

@Injectable()
export class ZodValidationPipe<T> implements PipeTransform {
  constructor(private schema: z.ZodType<T>) {}

  transform(value: unknown): T {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      console.log(fromError(result.error).toString());
      throw new CustomException(
        fromError(result.error).toString(),
        HttpStatus.BAD_REQUEST,
        {
          details: fromError(result.error).toString(),
        },
      );
    }
    return result.data;
  }
}
