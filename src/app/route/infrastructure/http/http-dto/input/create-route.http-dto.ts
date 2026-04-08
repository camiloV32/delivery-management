import { IsISO8601, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateRouteHttpDto {
  @IsUUID()
  @IsNotEmpty()
  vehicleId: string;

  @IsUUID()
  @IsNotEmpty()
  driverId: string;

  @IsISO8601()
  @IsNotEmpty()
  scheduledAt: string;
}
