import { IsNotEmpty, IsString } from "class-validator";

export class CreateDriverHttpDto {
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;
}
