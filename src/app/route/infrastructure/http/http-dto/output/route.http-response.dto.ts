import { RouteStatus } from '../../../../domain/enum/route-status.enum';

export class RouteHttpResponseDto {
  routeId: string;
  vehicleId: string;
  driverId: string;
  scheduledAt: Date;
  status: RouteStatus;
  startedAt: Date | null;
  deliveredAt: Date | null;
}
