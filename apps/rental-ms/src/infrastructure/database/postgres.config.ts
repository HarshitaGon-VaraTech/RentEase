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

    autoLoadEntities: true,
    entities: [path.resolve(__dirname, '../../**/*.entity.{ts,js}')],

    // Used by Nest TypeORM at runtime.
    migrations: [
      path.resolve(__dirname, '../../../../../migrations/rental-ms/**/*.{ts,js}'),
    ],

    logging: env.logging,
  };
};

