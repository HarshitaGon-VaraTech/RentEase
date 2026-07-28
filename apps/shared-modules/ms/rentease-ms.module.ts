import { Global, Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { MS_NAME } from "ms.enum";
import { RentEaseMsService } from "rentease-ms.service";

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672';

const mss = ClientsModule.register(
    Object.values(MS_NAME).map((name) => ({
        name,
        transport: Transport.RMQ,
        options: {
            urls: [RABBITMQ_URL],
            queue: `${name}_ms_queue`,
            queueOptions: {
                durable: true,
            },
        }
    }))
);

@Global()
@Module({
    imports: [mss],
    providers: [RentEaseMsService],
    exports: [RentEaseMsService],
})
export class RentEaseMsModule { }