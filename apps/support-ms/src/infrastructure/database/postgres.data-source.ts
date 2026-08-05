import 'reflect-metadata';
import * as path from 'path';
import { DataSource } from 'typeorm';
import { readPostgresConnectionEnv } from '../../../../shared-modules/typeorm/postgresEnv';

const env = readPostgresConnectionEnv();

// TypeORM CLI entrypoint for migrations in `migrations/support-ms/`.
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: env.host,
  port: env.port,
  username: env.username,
  password: env.password,
  database: env.database,
  synchronize: false,
  logging: env.logging,

  migrationsTableName: env.migrationsTableName,
  migrationsTransactionMode: 'each',
  migrations: [
    path.resolve(__dirname, '../../../../../migrations/support-ms/**/*.{ts,js}'),
  ],

  // Used by `migration:generate`.
  entities: [path.resolve(__dirname, '../../**/*.entity.{ts,js}')],
});

export default AppDataSource;

