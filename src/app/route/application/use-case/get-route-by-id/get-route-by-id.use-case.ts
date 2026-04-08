import { Route } from "src/app/route/domain/entity/route/route.domain-entity";
import { RouteRepository } from "src/app/route/domain/repository/route.repository";
import { Injectable } from "src/common/decorators/injectable.decorator";
import { ApplicationException } from "src/common/exceptions/application.exception";

@Injectable()
export class GetRouteByIdUseCase {
    constructor(private readonly routeRepository: RouteRepository) {}
    async execute(routeId: string): Promise<Route> {
        const route = await this.routeRepository.getRouteById(routeId);
        
    
        if(route === null) throw ApplicationException.create({
            code: "NOT_FOUND",
            message: "Route not found",
            details: {
                routeId
            }
        });

        return route;
    }
}