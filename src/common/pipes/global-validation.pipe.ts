import { ValidationError, ValidationPipe } from "@nestjs/common";
import { ApplicationException } from "src/common/exceptions/application.exception";

export const GlobalValidationPipe = new ValidationPipe({
    transform: true,
    whitelist: true,
    exceptionFactory: (errors: ValidationError[]) => ApplicationException.create({
        code: "BAD_REQUEST",
        message: "Validation failed",
        details: {
            errors: errors.map((error) => ({
                property: error.property,
                constraints: error.constraints ?? {},
                children: (error.children ?? []).map((child) => ({
                    property: child.property,
                    constraints: child.constraints ?? {},
                })),
            })),
        },
    }),
});
