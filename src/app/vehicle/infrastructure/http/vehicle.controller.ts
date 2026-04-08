import { Body, Controller, Post } from "@nestjs/common";
import { CreateVehicleUseCase } from "../../application/use-case/create-vehicle.use-case";
import { CreateVehicleHttpDto } from "./http-dto/input/create-vehicle.http-dto";
import { VehicleHttpResponseDto } from "./http-dto/output/vehicle.http-response.dto";

@Controller("vehicle")
export class VehicleController {
    constructor(
        private readonly createVehicleUseCase: CreateVehicleUseCase
    ) {}

    @Post()
    async createVehicle(
        @Body() createVehicleHttpDto: CreateVehicleHttpDto
    ): Promise<VehicleHttpResponseDto> {
        const vehicle = await this.createVehicleUseCase.execute({
            plate: createVehicleHttpDto.plate
        });

        return {
            id: vehicle.id,
            plate: vehicle.plate,
        };
    }
}
