import { IDriver } from "../interface/driver.interface";

export class Driver {
    constructor(private readonly props: IDriver) {}

    toPrimitives(): IDriver {
        return {
            driverId: this.props.driverId,
            firstName: this.props.firstName,
            lastName: this.props.lastName,
        };
    }
}
