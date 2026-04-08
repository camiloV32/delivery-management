
import { RouteStatus } from '../../enum/route-status.enum';
import { IRoute } from '../../interface/route.interface';
export class Route {
  constructor(private readonly props: IRoute) {}

  get routeId(): string {
    return this.props.routeId;
  }

  get status(): RouteStatus {
    return this.props.status;
  }

  start(): void {
    this.props.status = RouteStatus.IN_PROGRESS;
  }

  deliver(): void {
    this.props.status = RouteStatus.DELIVERED;
  }

  toPrimitives(): IRoute {
    return {
      routeId: this.props.routeId,
      vehicleId: this.props.vehicleId,
      driverId: this.props.driverId,
      scheduledAt: this.props.scheduledAt,
      status: this.props.status,
      startedAt: this.props.startedAt,
      deliveredAt: this.props.deliveredAt,
    };
  }
}
