import { Route } from '../entity/route/route.domain-entity';
import { ICreateRoute } from '../interface/create-route.interface';

export abstract class RouteRepository {
  abstract createRoute(props: ICreateRoute): Promise<Route>;
  abstract getRouteById(routeId: string): Promise<Route | null>;
  abstract updateRoute(route: Route): Promise<string>;
  abstract findAllRoutes(): Promise<Route[]>;
}
