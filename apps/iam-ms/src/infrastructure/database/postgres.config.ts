import * as path from 'path';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { readPostgresConnectionEnv } from '../../../../shared-modules/typeorm/postgresEnv';

export const postgresConfig = (): TypeOrmModuleOptions => {
  const env = readPostgresConnectionEnv();

  return {
    type: 'postgres',
    host: env.host,
    port: env.port,
    username: env.username,
    password: env.password,
    database: env.database,
    synchronize: false,

    // Shared migration tracking table across all MS.
    migrationsTableName: env.migrationsTableName,
    migrationsTransactionMode: 'each',
    migrationsRun: false,

    // Required for runtime usage (and convenient discovery when you use `TypeOrmModule.forFeature`).
    autoLoadEntities: true,
    entities: [path.resolve(__dirname, '../../**/*.entity.{ts,js}')],

    // Used by Nest TypeORM when you run queries; migrations CLI uses the `postgres.data-source.ts`.
    migrations: [
      path.resolve(__dirname, '../../../../../migrations/iam-ms/**/*.{ts,js}'),
    ],

    logging: env.logging,
  };
};