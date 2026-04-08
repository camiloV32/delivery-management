import { Injectable } from 'src/common/decorators/injectable.decorator';
import { RouteRepository } from '../../../domain/repository/route.repository';
import { CreateRouteDto, CreateRouteResultDto } from './create-route.dto';

@Injectable()
export class CreateRouteUseCase {
  constructor(private readonly routeRepository: RouteRepository) {}

  async execute(props: CreateRouteDto): Promise<CreateRouteResultDto> {
    const route = await this.routeRepository.createRoute({
      vehicleId: props.vehicleId,
      driverId: props.driverId,
      scheduledAt: props.scheduledAt,
    });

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
  }
}
