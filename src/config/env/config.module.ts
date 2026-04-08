import { ConfigModule } from '@nestjs/config';
import appConfig from '../app/app.config';
import { envVarsSchema } from './env.schema';

export const AppConfigModule = ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: ['.env'],
  validationSchema: envVarsSchema,
  load: [appConfig],
});
