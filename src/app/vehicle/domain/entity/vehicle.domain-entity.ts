import { IVehicle } from "../interface/vehicle.interface";

export class Vehicle {
    constructor(private readonly props: IVehicle) {}

    toPrimitives(): IVehicle {
        return {
            vehicleId: this.props.vehicleId,
            plate: this.props.plate,
        };
    }
}
