import { Body, Controller, Post } from "@nestjs/common";
import { CreateDriverUseCase } from "../../application/use-case/create-driver.use-case";
import { CreateDriverHttpDto } from "./http-dto/input/create-driver.http-dto";
import { DriverHttpResponseDto } from "./http-dto/output/driver.http-response.dto";

@Controller("driver")
export class DriverController {
    constructor(
        private readonly createDriverUseCase: CreateDriverUseCase
    ) {}

    @Post()
    async createDriver(
        @Body() createDriverHttpDto: CreateDriverHttpDto
    ): Promise<DriverHttpResponseDto> {
        const driver = await this.createDriverUseCase.execute({
            firstName: createDriverHttpDto.firstName,
            lastName: createDriverHttpDto.lastName
        });

        return {
            id: driver.id,
            firstName: driver.firstName,
            lastName: driver.lastName,
        };
    }
}
