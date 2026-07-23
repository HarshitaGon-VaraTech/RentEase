import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const postgresCofigurator = (
    configService: ConfigService,
): Promise<TypeOrmModuleOptions> | TypeOrmModuleOptions => {
    const config = configService.get('postgres');

    return {
        type: 'postgres',
        host: config.host,
        port: config.port,
        username: config.username,
        password: config.password,
        database: config.database,
        synchronize: false,
        migrationsTableName: 'db_migrations',
        migrations: [
            `${__dirname}/../../migrations/dba/*{.ts,.js}`,
            `${__dirname}/../../migrations/functions-and-triggers/*{.ts,.js}`,
            `${__dirname}/../../migrations/seeds/*{.ts,.js}`,
        ],
        migrationsRun: true,
        autoLoadEntities: true,
        entities: [
            `${__dirname}/../../**/entities/*.entity.ts`,
            `${__dirname}/../../**/entities/*.entity.js`,
        ],
        migrationsTransactionMode: 'each',
    };
};