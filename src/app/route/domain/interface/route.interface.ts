import { RouteStatus } from '../enum/route-status.enum';

export interface IRoute {
  routeId: string;
  vehicleId: string;
  driverId: string;
  scheduledAt: Date;
  status: RouteStatus;
  startedAt: Date | null;
  deliveredAt: Date | null;
}
