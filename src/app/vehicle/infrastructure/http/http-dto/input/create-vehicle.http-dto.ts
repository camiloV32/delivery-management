import { Transform } from "class-transformer";
import {
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    Matches,
    Validate,
    ValidateIf,
    ValidationArguments,
    ValidatorConstraint,
    ValidatorConstraintInterface,
} from "class-validator";

export enum ColombianPlateType {
    PARTICULAR = "PARTICULAR",
    OFICIAL = "OFICIAL",
    PUBLICO = "PUBLICO",
    DIPLOMATICO = "DIPLOMATICO",
    IMPORTACION_TEMPORAL = "IMPORTACION_TEMPORAL",
    REMOLQUE = "REMOLQUE",
    ANTIGUO = "ANTIGUO",
}

const GENERIC_INTERNATIONAL_PLATE_REGEX = /^[A-Z0-9-]{4,12}$/;

const COLOMBIAN_PLATE_PATTERNS: Record<ColombianPlateType, RegExp> = {
    [ColombianPlateType.PARTICULAR]: /^[A-Z]{3}[0-9]{3}$/,
    [ColombianPlateType.OFICIAL]: /^[A-Z]{3}[0-9]{3}$/,
    [ColombianPlateType.PUBLICO]: /^[A-Z]{3}[0-9]{3}$/,
    [ColombianPlateType.DIPLOMATICO]: /^(CC|CD|AT|OI)[0-9]{4}$/,
    [ColombianPlateType.IMPORTACION_TEMPORAL]: /^[A-Z]{2}[0-9]{4}$/,
    [ColombianPlateType.REMOLQUE]: /^R[0-9]{5}$/,
    [ColombianPlateType.ANTIGUO]: /^[A-Z]{3}[0-9]{3}$/,
};

@ValidatorConstraint({ name: "isValidPlateByCountryAndType", async: false })
class PlateByCountryAndTypeValidator implements ValidatorConstraintInterface {
    validate(value: unknown, args: ValidationArguments): boolean {
        if (typeof value !== "string") {
            return false;
        }

        const dto = args.object as CreateVehicleHttpDto;
        const normalizedPlate = normalizePlate(value);

        if (dto.countryCode === "CO") {
            if (!dto.plateType) {
                return false;
            }

            return COLOMBIAN_PLATE_PATTERNS[dto.plateType]?.test(normalizedPlate) ?? false;
        }

        return GENERIC_INTERNATIONAL_PLATE_REGEX.test(normalizedPlate);
    }

    defaultMessage(args: ValidationArguments): string {
        const dto = args.object as CreateVehicleHttpDto;

        if (dto.countryCode === "CO") {
            return "plate must match the selected Colombian plate type";
        }

        return "plate must be a valid international alphanumeric plate";
    }
}

function normalizePlate(value: string): string {
    return value.replace(/\s+/g, "").toUpperCase().trim();
}

export class CreateVehicleHttpDto {
    @IsString()
    @IsNotEmpty()
    @Transform(({ value }) => typeof value === "string" ? value.trim().toUpperCase() : value)
    @Matches(/^[A-Z]{2}$/, {
        message: "countryCode must be a valid ISO 3166-1 alpha-2 code",
    })
    countryCode: string;

    @ValidateIf((dto: CreateVehicleHttpDto) => dto.countryCode === "CO" || dto.plateType !== undefined)
    @IsOptional()
    @IsEnum(ColombianPlateType, {
        message: "plateType must be a valid Colombian plate type",
    })
    plateType?: ColombianPlateType;

    @IsString()
    @IsNotEmpty()
    @Transform(({ value }) => typeof value === "string" ? normalizePlate(value) : value)
    @Validate(PlateByCountryAndTypeValidator)
    plate: string;
}
