import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CreateDriverUseCase } from "../application/use-case/create-driver.use-case";
import { DriverRepository } from "../domain/repository/driver.repository";
import { DriverController } from "./http/driver.controller";
import { DriverMapper } from "./persistence/driver.mapper";
import { DriverOrmEntity } from "./persistence/driver.persistence-entity";
import { DriverRepositoryImpl } from "./persistence/driver.repository-impl";

@Module({
    imports: [
        TypeOrmModule.forFeature([DriverOrmEntity])
    ],
    controllers: [
        DriverController
    ],
    providers: [
        CreateDriverUseCase,

        DriverMapper,

        DriverRepositoryImpl,
        {
            provide: DriverRepository,
            useExisting: DriverRepositoryImpl
        }
    ],
    exports: [],
})
export class DriverModule {}
