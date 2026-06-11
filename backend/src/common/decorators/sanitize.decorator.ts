import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const SanitizedBody = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const body = request.body;

    if (typeof body === 'object' && body !== null) {
      return sanitizeObject(body);
    }

    return body;
  },
);

function sanitizeObject(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeObject(item));
  }

  if (typeof obj === 'object' && obj !== null) {
    const sanitized: any = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        sanitized[key] = sanitizeValue(obj[key]);
      }
    }
    return sanitized;
  }

  return sanitizeValue(obj);
}

function sanitizeValue(value: any): any {
  if (typeof value === 'string') {
    return value
      .replace(/[<>]/g, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+=/gi, '')
      .trim();
  }

  if (typeof value === 'object' && value !== null) {
    return sanitizeObject(value);
  }

  return value;
}
