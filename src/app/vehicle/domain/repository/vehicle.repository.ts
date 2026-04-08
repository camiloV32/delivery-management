import { Vehicle } from "../entity/vehicle.domain-entity";
import { ICreateVehicle } from "../interface/create-vehicle.interface";

export abstract class VehicleRepository {
    abstract createVehicle(props: ICreateVehicle): Promise<Vehicle>
}