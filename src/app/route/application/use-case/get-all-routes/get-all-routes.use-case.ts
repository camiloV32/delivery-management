import { Injectable } from 'src/common/decorators/injectable.decorator';
import { RouteRepository } from '../../../domain/repository/route.repository';
import { RouteHttpResponseDto } from '../../../infrastructure/http/http-dto/output/route.http-response.dto';

@Injectable()
export class GetAllRoutesUseCase {
  constructor(private readonly routeRepository: RouteRepository) {}

  async execute(): Promise<RouteHttpResponseDto[]> {
    const routes = await this.routeRepository.findAllRoutes();

    return routes.map((route) => {
      const primitives = route.toPrimitives();

      return {
        routeId: primitives.routeId,
        vehicleId: primitives.vehicleId,
        driverId: primitives.driverId,
        scheduledAt: primitives.scheduledAt,
        status: primitives.status,
        startedAt: primitives.startedAt,
        deliveredAt: primitives.deliveredAt,
      };
    });
  }
}
