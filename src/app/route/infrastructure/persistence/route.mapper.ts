import { DriverOrmEntity } from 'src/app/driver/infrastructure/persistence/driver.persistence-entity';
import { VehicleOrmEntity } from 'src/app/vehicle/infrastructure/persistence/vehicle.persistence-entity';
import { Route } from '../../domain/entity/route/route.domain-entity';
import { IRoute } from '../../domain/interface/route.interface';
import { RouteOrmEntity } from './route.persistence-entity';

export class RouteMapper {
  toDomain(props: RouteOrmEntity): Route {
    return new Route({
      routeId: props.id,
      vehicleId: props.vehicle.id,
      driverId: props.driver.id,
      scheduledAt: props.scheduledAt,
      status: props.status,
      startedAt: props.startedAt,
      deliveredAt: props.deliveredAt,
    });
  }

  toInfrastructure(props: Route): RouteOrmEntity {
    const route: IRoute = props.toPrimitives();
    const ormEntity = new RouteOrmEntity();
    const vehicle = new VehicleOrmEntity();
    const driver = new DriverOrmEntity();

    vehicle.id = route.vehicleId;
    driver.id = route.driverId;

    ormEntity.id = route.routeId;
    ormEntity.vehicle = vehicle;
    ormEntity.driver = driver;
    ormEntity.scheduledAt = route.scheduledAt;
    ormEntity.status = route.status;
    ormEntity.startedAt = route.startedAt;
    ormEntity.deliveredAt = route.deliveredAt;

    return ormEntity;
  }
}
