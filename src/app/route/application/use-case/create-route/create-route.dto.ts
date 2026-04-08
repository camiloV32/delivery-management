import { RouteStatus } from "src/app/route/domain/enum/route-status.enum";

export interface CreateRouteDto {
  vehicleId: string;
  driverId: string;
  scheduledAt: Date;
}

export interface CreateRouteResultDto {
  routeId: string;
  vehicleId: string;
  driverId: string;
  scheduledAt: Date;
  status: RouteStatus;
  startedAt: Date | null;
  deliveredAt: Date | null;
}
