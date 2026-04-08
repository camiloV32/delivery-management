import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ApplicationException } from "src/common/exceptions/application.exception";
import { Driver } from "../../domain/entity/driver.domain-entity";
import { ICreateDriver } from "../../domain/interface/create-driver.interface";
import { DriverRepository } from "../../domain/repository/driver.repository";
import { DriverMapper } from "./driver.mapper";
import { DriverOrmEntity } from "./driver.persistence-entity";

@Injectable()
export class DriverRepositoryImpl implements DriverRepository {
    constructor(
        @InjectRepository(DriverOrmEntity) private readonly entity: Repository<DriverOrmEntity>,
        private readonly driverMapper: DriverMapper
    ) {}

    async createDriver(props: ICreateDriver): Promise<Driver> {
        try {
            const driverToPersist = this.entity.create({
                firstName: props.firstName,
                lastName: props.lastName
            });
            const persistedDriver = await this.entity.save(driverToPersist);
            return this.driverMapper.toDomain(persistedDriver);
        } catch (error) {
            throw ApplicationException.create({
                code: "INTERNAL_ERROR",
                message: "(createDriver) Create driver error",
                cause: error,
                details: {
                    firstName: props.firstName,
                    lastName: props.lastName,
                }
            });
        }
    }
}
