import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ApplicationException } from 'src/common/exceptions/application.exception';
import { Repository } from 'typeorm';
import { DriverOrmEntity } from 'src/app/driver/infrastructure/persistence/driver.persistence-entity';
import { VehicleOrmEntity } from 'src/app/vehicle/infrastructure/persistence/vehicle.persistence-entity';
import { RouteStatus } from '../../domain/enum/route-status.enum';
import { Route } from '../../domain/entity/route/route.domain-entity';
import { ICreateRoute } from '../../domain/interface/create-route.interface';
import { RouteRepository } from '../../domain/repository/route.repository';
import { RouteMapper } from './route.mapper';
import { RouteOrmEntity } from './route.persistence-entity';

@Injectable()
export class RouteRepositoryImpl implements RouteRepository {
  constructor(
    @InjectRepository(RouteOrmEntity)
    private readonly entity: Repository<RouteOrmEntity>,
    @InjectRepository(VehicleOrmEntity)
    private readonly vehicleEntity: Repository<VehicleOrmEntity>,
    @InjectRepository(DriverOrmEntity)
    private readonly driverEntity: Repository<DriverOrmEntity>,
    private readonly routeMapper: RouteMapper,
  ) {}

  async createRoute(props: ICreateRoute): Promise<Route> {
    try {
      await this.ensureRelationsExist(props);

      const routeToPersist = this.entity.create({
        vehicle: { id: props.vehicleId },
        driver: { id: props.driverId },
        scheduledAt: props.scheduledAt,
        status: RouteStatus.PENDING,
        startedAt: null,
        deliveredAt: null,
      });

      const persistedRoute = await this.entity.save(routeToPersist);

      return this.routeMapper.toDomain(persistedRoute);
    } catch (error) {
      throw ApplicationException.create({
        code: 'INTERNAL_ERROR',
        message: '(createRoute) Create route error',
        cause: error,
        details: {
          vehicleId: props.vehicleId,
          driverId: props.driverId,
          scheduledAt: props.scheduledAt,
        },
      });
    }
  }

  async getRouteById(routeId: string): Promise<Route | null> {
    try {
      const persistedRoute = await this.entity.findOne({ where: { id: routeId }, relations: { driver: true, vehicle: true } });
      return persistedRoute !== null ? this.routeMapper.toDomain(persistedRoute): null;
    } catch (error) {
      throw ApplicationException.create({
        code: 'INTERNAL_ERROR',
        message: '(getRouteById) Get route by id error',
        cause: error,
        details: {
          routeId,
        },
      });
    }
  }

  async updateRoute(route: Route): Promise<string> {
    try {
      const routeToPersist = this.routeMapper.toInfrastructure(route);
      const persistedRoute = this.entity.create(routeToPersist);
      const updatedRoute = await this.entity.save(persistedRoute);
      return updatedRoute.id;
    } catch (error) {
      throw ApplicationException.create({
        code: 'INTERNAL_ERROR',
        message: '(updateRoute) Update route by id error',
        cause: error,
        details: {
          routeId: route.routeId,
        },
      });
    }
  }

  async findAllRoutes(): Promise<Route[]> {
    try {
      const routes = await this.entity.find({
        relations: { vehicle: true, driver: true },
      });

      return routes.map((route) => this.routeMapper.toDomain(route));
    } catch (error) {
      throw ApplicationException.create({
        code: 'INTERNAL_ERROR',
        message: '(findAllRoutes) Find all routes error',
        cause: error,
        details: {},
      });
    }
  }

  private async ensureRelationsExist(props: ICreateRoute): Promise<void> {
    const [vehicleExists, driverExists] = await Promise.all([
      this.vehicleEntity.exists({
        where: {
          id: props.vehicleId,
        },
      }),
      this.driverEntity.exists({
        where: {
          id: props.driverId,
        },
      }),
    ]);

    if (!vehicleExists) {
      throw ApplicationException.create({
        code: 'NOT_FOUND',
        message: 'Vehicle not found',
        details: {
          vehicleId: props.vehicleId,
        },
      });
    }

    if (!driverExists) {
      throw ApplicationException.create({
        code: 'NOT_FOUND',
        message: 'Driver not found',
        details: {
          driverId: props.driverId,
        },
      });
    }
  }

}
