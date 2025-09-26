export abstract class ApplicationException extends Error {
  abstract readonly code: string;
  
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class ValidationException extends ApplicationException {
  readonly code = 'VALIDATION_ERROR';
}

export class NotFoundException extends ApplicationException {
  readonly code = 'NOT_FOUND';
}

export class ConflictException extends ApplicationException {
  readonly code = 'CONFLICT';
}

export class UnauthorizedException extends ApplicationException {
  readonly code = 'UNAUTHORIZED';
}