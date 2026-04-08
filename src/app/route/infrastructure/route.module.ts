import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DriverOrmEntity } from 'src/app/driver/infrastructure/persistence/driver.persistence-entity';
import { VehicleOrmEntity } from 'src/app/vehicle/infrastructure/persistence/vehicle.persistence-entity';
import { CreateRouteUseCase } from '../application/use-case/create-route/create-route.use-case';
import { UpdateRouteStatusUseCase } from '../application/use-case/update-route-status/update-route-status.use-case';
import { RouteRepository } from '../domain/repository/route.repository';
import { RouteController } from './http/route.controller';
import { RouteMapper } from './persistence/route.mapper';
import { RouteOrmEntity } from './persistence/route.persistence-entity';
import { RouteRepositoryImpl } from './persistence/route.repository-impl';
import { GetRouteByIdUseCase } from '../application/use-case/get-route-by-id/get-route-by-id.use-case';
import { GetAllRoutesUseCase } from '../application/use-case/get-all-routes/get-all-routes.use-case';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      RouteOrmEntity,
      VehicleOrmEntity,
      DriverOrmEntity,
    ]),
  ],
  controllers: [RouteController],
  providers: [
    CreateRouteUseCase,
    UpdateRouteStatusUseCase,
    GetRouteByIdUseCase,
    GetAllRoutesUseCase,
    RouteMapper,
    RouteRepositoryImpl,
    {
      provide: RouteRepository,
      useExisting: RouteRepositoryImpl,
    },
  ],
  exports: [],
})
export class RouteModule {}
