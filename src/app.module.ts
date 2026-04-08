import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TypeOrmDatabaseConfigModule } from './config/database/typeorm.config';
import { AppConfigModule } from './config/env/config.module';
import { VehicleModule } from './app/vehicle/infrastructure/vehicle.module';
import { DriverModule } from './app/driver/infrastructure/driver.module';
import { RouteModule } from './app/route/infrastructure/route.module';

@Module({
  imports: [
    AppConfigModule,
    TypeOrmDatabaseConfigModule,
    VehicleModule,
    DriverModule,
    RouteModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
