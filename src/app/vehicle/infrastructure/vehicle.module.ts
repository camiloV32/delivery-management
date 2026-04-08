import { Module } from "@nestjs/common";
import { VehicleRepository } from "../domain/repository/vehicle.repository";
import { VehicleRepositoryImpl } from "./persistence/vehicle.repository-impl";
import { TypeOrmModule } from "@nestjs/typeorm";
import { VehicleOrmEntity } from "./persistence/vehicle.persistence-entity";
import { CreateVehicleUseCase } from "../application/use-case/create-vehicle.use-case";
import { VehicleController } from "./http/vehicle.controller";
import { VehicleMapper } from "./persistence/vehicle.mapper";


@Module({
    imports: [
        TypeOrmModule.forFeature([VehicleOrmEntity])
    ],
    controllers: [
        VehicleController
    ],
    providers: [
        CreateVehicleUseCase,

        VehicleMapper,

        VehicleRepositoryImpl,
        {
            provide: VehicleRepository,
            useExisting: VehicleRepositoryImpl
        }
    ],
    exports: [],
})
export class VehicleModule {}
