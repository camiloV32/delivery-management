import { InjectRepository } from "@nestjs/typeorm";
import { VehicleRepository } from "../../domain/repository/vehicle.repository";
import { VehicleOrmEntity } from "./vehicle.persistence-entity";
import { Repository } from "typeorm";
import { Vehicle } from "../../domain/entity/vehicle.domain-entity";
import { ICreateVehicle } from "../../domain/interface/create-vehicle.interface";
import { Injectable } from "@nestjs/common";
import { VehicleMapper } from "./vehicle.mapper";
import { ApplicationException } from "src/common/exceptions/application.exception";

@Injectable()
export class VehicleRepositoryImpl implements VehicleRepository {
    constructor(
        @InjectRepository(VehicleOrmEntity) private readonly entity: Repository<VehicleOrmEntity>,
        private readonly vehicleMapper: VehicleMapper
    ) {}

    async createVehicle(props: ICreateVehicle): Promise<Vehicle> {
        try {
            const vehicleToPersist = this.entity.create({
                plate: props.plate
            });
            const persistedVehicle = await this.entity.save(vehicleToPersist );
            return this.vehicleMapper.toDomain(persistedVehicle );
        } catch (error) {
            throw ApplicationException.create({
                code: "INTERNAL_ERROR",
                message: "(createVehicle) Create vehicle error",
                cause: error,
                details: {
                    plate: props.plate
                }
            })
        }
    }
}