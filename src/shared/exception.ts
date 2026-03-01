import { HttpStatus } from '@nestjs/common';

export class CustomException extends Error {
  constructor(
    public message: string,
    public statusCode: HttpStatus,
    public customProperties: Record<string, any>,
  ) {
    super(message);
  }
}
