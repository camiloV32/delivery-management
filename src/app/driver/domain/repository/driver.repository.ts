import { Driver } from "../entity/driver.domain-entity";
import { ICreateDriver } from "../interface/create-driver.interface";

export abstract class DriverRepository {
    abstract createDriver(props: ICreateDriver): Promise<Driver>
}
