import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApplicationException, ErrorCode } from 'src/common/exceptions/application.exception';

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalHttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof ApplicationException) {
      const payload = exception.toHttpPayload();

      this.logger.error(payload);
      if(exception.cause) this.logger.error(exception.cause);

      return response.status(ERROR_CODE_TO_HTTP_STATUS[exception.code]).json({
        ...payload,
        path: request.url,
        timestamp: new Date().toISOString(),
      });
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const res = exception.getResponse();

      this.logger.error(res);

      return response.status(status).json({
        ...(typeof res === 'string' ? { message: res } : res),
        path: request.url,
        timestamp: new Date().toISOString(),
      });
    }

    this.logger.error(
      'Unhandled HTTP exception',
      exception instanceof Error ? exception.stack : undefined,
    );

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
      details: {},
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }

}
export const ERROR_CODE_TO_HTTP_STATUS: Record<ErrorCode, HttpStatus> = {
  "BAD_REQUEST": HttpStatus.BAD_REQUEST,
  "NOT_FOUND": HttpStatus.NOT_FOUND,
  "UNAUTHORIZED": HttpStatus.UNAUTHORIZED,
  "INTERNAL_ERROR": HttpStatus.INTERNAL_SERVER_ERROR,
};
