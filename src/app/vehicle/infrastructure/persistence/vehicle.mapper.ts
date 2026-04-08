import { Vehicle } from "../../domain/entity/vehicle.domain-entity";
import { VehicleOrmEntity } from "./vehicle.persistence-entity";
import { IVehicle } from "../../domain/interface/vehicle.interface";

export class VehicleMapper {
    toDomain(props: VehicleOrmEntity): Vehicle {
        return new Vehicle({
            vehicleId: props.id,
            plate: props.plate,
        });
    }

    toInfrastructure(props: Vehicle): VehicleOrmEntity {
        const vehicle: IVehicle = props.toPrimitives();
        const ormEntity = new VehicleOrmEntity();

        ormEntity.id = vehicle.vehicleId;
        ormEntity.plate = vehicle.plate;

        return ormEntity;
    }
}
