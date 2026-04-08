import { Driver } from "../../domain/entity/driver.domain-entity";
import { IDriver } from "../../domain/interface/driver.interface";
import { DriverOrmEntity } from "./driver.persistence-entity";

export class DriverMapper {
    toDomain(props: DriverOrmEntity): Driver {
        return new Driver({
            driverId: props.id,
            firstName: props.firstName,
            lastName: props.lastName,
        });
    }

    toInfrastructure(props: Driver): DriverOrmEntity {
        const driver: IDriver = props.toPrimitives();
        const ormEntity = new DriverOrmEntity();

        ormEntity.id = driver.driverId;
        ormEntity.firstName = driver.firstName;
        ormEntity.lastName = driver.lastName;

        return ormEntity;
    }
}
