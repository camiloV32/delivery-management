export type ErrorCode =
  | 'BAD_REQUEST'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'INTERNAL_ERROR';

interface ApplicationExceptionProps {
    code: ErrorCode;
    message: string;
    details: Record<string, unknown>;
    cause?: unknown;
}

export class ApplicationException extends Error {
  private constructor(private readonly props: ApplicationExceptionProps) {
    super(props.message);
    this.name = ApplicationException.name;
  }

  static create(props: ApplicationExceptionProps): ApplicationException {
    if (props.cause instanceof ApplicationException) {
      return props.cause;
    }

    return new ApplicationException({
      code: props.code,
      message: props.message,
      details: props.details,
      cause: props.cause instanceof Error ? props.cause.message : props.cause,
    });
  }

  toHttpPayload(): Record<string, unknown> {
    return {
      code: this.props.code,
      message: this.props.message,
      details: this.props.details ?? {},
    };
  }

  get code(): ErrorCode {
    return this.props.code;
  }

  get details(): Record<string, unknown> {
    return this.props.details ?? {};
  }

  get cause(): unknown {
    return this.props.cause;
  }
}