import { TypeOrmModuleOptions } from '@nestjs/typeorm';


type DatabaseEnv = {
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  DB_LOGGING?: boolean;
};

export function buildTypeOrmOptions(
  env: DatabaseEnv,
): TypeOrmModuleOptions {
  return {
    type: 'mysql',
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    logging: env.DB_LOGGING ?? false,
    migrationsRun: true,
    synchronize: true,
    entities: [
      'src/app/**/infrastructure/persistence/*.persistence-entity.ts',
      'dist/app/**/infrastructure/persistence/*.persistence-entity.js',
    ],
    migrations: ['src/database/migrations/*.ts', 'dist/database/migrations/*.js'],
    migrationsTableName: 'typeorm_migrations',
  };
}
