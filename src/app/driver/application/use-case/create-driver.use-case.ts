import { Injectable } from "src/common/decorators/injectable.decorator";
import { DriverRepository } from "../../domain/repository/driver.repository";
import { CreateDriverDto, CreateDriverResultDto } from "./create-driver.dto";

@Injectable()
export class CreateDriverUseCase {
    constructor(
        private readonly driverRepository: DriverRepository
    ) {}

    async execute(props: CreateDriverDto): Promise<CreateDriverResultDto> {
        const driver = await this.driverRepository.createDriver({
            firstName: props.firstName,
            lastName: props.lastName
        });

        const primitives = driver.toPrimitives();

        return {
            id: primitives.driverId,
            firstName: primitives.firstName,
            lastName: primitives.lastName,
        };
    }
}
