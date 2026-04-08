import { RouteStatus } from 'src/app/route/domain/enum/route-status.enum';

export interface UpdateRouteStatusDto {
  routeId: string;
  status: RouteStatus;
}

export interface UpdateRouteStatusResultDto {
  routeId: string;
}
