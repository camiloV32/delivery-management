import { IsEnum, IsNotEmpty } from "class-validator";
import { RouteStatus } from "src/app/route/domain/enum/route-status.enum";


export class UpdateRouteStatusHttpDto {
    @IsEnum(RouteStatus)
    @IsNotEmpty()
    status: RouteStatus;
}