import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CreateRouteUseCase } from '../../application/use-case/create-route/create-route.use-case';
import { UpdateRouteStatusUseCase } from '../../application/use-case/update-route-status/update-route-status.use-case';
import { CreateRouteHttpDto } from './http-dto/input/create-route.http-dto';
import { RouteHttpResponseDto } from './http-dto/output/route.http-response.dto';
import { UpdateRouteStatusHttpDto } from './http-dto/input/update-route-status.http-dto';
import { GetAllRoutesUseCase } from '../../application/use-case/get-all-routes/get-all-routes.use-case';

@Controller('route')
export class RouteController {
  constructor(
    private readonly createRouteUseCase: CreateRouteUseCase,
    private readonly updateRouteStatusUseCase: UpdateRouteStatusUseCase,
    private readonly getAllRoutesUseCase: GetAllRoutesUseCase,
  ) {}

  @Post()
  async createRoute(
    @Body() createRouteHttpDto: CreateRouteHttpDto,
  ): Promise<RouteHttpResponseDto> {
    const route = await this.createRouteUseCase.execute({
      vehicleId: createRouteHttpDto.vehicleId,
      driverId: createRouteHttpDto.driverId,
      scheduledAt: new Date(createRouteHttpDto.scheduledAt),
    });

    return {
      routeId: route.routeId,
      vehicleId: route.vehicleId,
      driverId: route.driverId,
      scheduledAt: route.scheduledAt,
      status: route.status,
      startedAt: route.startedAt,
      deliveredAt: route.deliveredAt,
    };
  }

  @Patch(":routeId/status")
  async updateRouteStatus(
    @Body() updateRouteStatusHttpDto: UpdateRouteStatusHttpDto,
    @Param("routeId", ParseUUIDPipe) routeId: string
  ): Promise<{ success: true}> {
    await this.updateRouteStatusUseCase.execute({
      routeId,
      status: updateRouteStatusHttpDto.status,
    });

    return { success: true };
  }

  @Get()
  async findAll(): Promise<RouteHttpResponseDto[]> {
    const routes = await this.getAllRoutesUseCase.execute();

    return routes.map((route) => ({
      routeId: route.routeId,
      vehicleId: route.vehicleId,
      driverId: route.driverId,
      scheduledAt: route.scheduledAt,
      status: route.status,
      startedAt: route.startedAt,
      deliveredAt: route.deliveredAt,
    }))

  }
}
