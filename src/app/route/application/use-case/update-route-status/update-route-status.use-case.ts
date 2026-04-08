import { Injectable } from 'src/common/decorators/injectable.decorator';
import { RouteRepository } from '../../../domain/repository/route.repository';
import {
  UpdateRouteStatusDto,
  UpdateRouteStatusResultDto,
} from './update-route-status.dto';
import { ApplicationException } from 'src/common/exceptions/application.exception';
import { GetRouteByIdUseCase } from '../get-route-by-id/get-route-by-id.use-case';
import { RouteStatus } from 'src/app/route/domain/enum/route-status.enum';

@Injectable()
export class UpdateRouteStatusUseCase {
  constructor(
    private readonly routeRepository: RouteRepository,
    private readonly getRouteById: GetRouteByIdUseCase
  ) {}

  async execute(props: UpdateRouteStatusDto): Promise<UpdateRouteStatusResultDto> {


    const route = await this.getRouteById.execute(props.routeId);
    const routeStatus = route.status;

    if(props.status === RouteStatus.IN_PROGRESS && routeStatus === RouteStatus.PENDING) route.start();
    else if(props.status === RouteStatus.DELIVERED && routeStatus === RouteStatus.IN_PROGRESS) route.deliver();
    else throw ApplicationException.create({
      code: "BAD_REQUEST",
      message: "Invalid status",
      details: {
        currentStatus: routeStatus
      }
    })
    const updatedRoute = await this.routeRepository.updateRoute(route);

    return {
      routeId: updatedRoute,
    };
  }
}