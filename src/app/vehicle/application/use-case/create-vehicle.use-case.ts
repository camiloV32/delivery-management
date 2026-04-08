import { Injectable } from "src/common/decorators/injectable.decorator";
import { VehicleRepository } from "../../domain/repository/vehicle.repository";
import { CreateVehicleDto, CreateVehicleResultDto } from "./create-vehicle.dto";

@Injectable()
export class CreateVehicleUseCase {
    constructor(
        private readonly vehicleRepository: VehicleRepository
    ) {}

    async execute(props: CreateVehicleDto): Promise<CreateVehicleResultDto> {
        const vehicle = await this.vehicleRepository.createVehicle({
            plate: props.plate
        });

        const primitives = vehicle.toPrimitives();

        return {
            id: primitives.vehicleId,
            plate: primitives.plate,
        };
    }
}
