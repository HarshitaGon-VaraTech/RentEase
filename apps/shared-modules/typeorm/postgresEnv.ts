export interface PostgresConnectionEnv {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  logging: boolean;
  migrationsTableName: string;
}

function required(env: NodeJS.ProcessEnv, key: string): string {
  const value = env[key];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${key}. ` +
        `Set it before starting the service or running migrations.`,
    );
  }
  return value;
}

function optional(env: NodeJS.ProcessEnv, key: string): string | undefined {
  const value = env[key];
  return value ? value : undefined;
}

export function readPostgresConnectionEnv(
  env: NodeJS.ProcessEnv = process.env,
): PostgresConnectionEnv {
  const host = required(env, 'DB_HOST');
  const portRaw = optional(env, 'DB_PORT') ?? '5432';
  const port = Number(portRaw);
  if (Number.isNaN(port)) {
    throw new Error(`Invalid DB_PORT value: "${portRaw}"`);
  }

  const username = required(env, 'DB_USERNAME');
  const password = required(env, 'DB_PASSWORD');

  // Support both DB_* and POSTGRES_* naming conventions.
  const database =
    optional(env, 'DB_DATABASE') ??
    optional(env, 'DB_NAME') ??
    optional(env, 'POSTGRES_DB') ??
    'postgres';

  const logging = (env.DB_LOGGING ?? 'false').toLowerCase() === 'true';
  const migrationsTableName = env.DB_MIGRATIONS_TABLE ?? 'db_migrations';

  return {
    host,
    port,
    username,
    password,
    database,
    logging,
    migrationsTableName,
  };
}

