import { Injectable, Inject } from "@nestjs/common";
import { MS_NAME } from "./ms.enum";
import { ClientProxy } from "@nestjs/microservices";

@Injectable()
export class RentEaseMsService {
    private readonly clients: Record<MS_NAME, ClientProxy>;

    constructor(
        @Inject(MS_NAME.IAM) iamClient: ClientProxy,
        @Inject(MS_NAME.NOTIFICATION) notificationClient: ClientProxy,
        @Inject(MS_NAME.RENTAL) rentalClient: ClientProxy,
        @Inject(MS_NAME.SUPPORT) supportClient: ClientProxy,
    ) {
        this.clients = {
            [MS_NAME.IAM]: iamClient,
            [MS_NAME.NOTIFICATION]: notificationClient,
            [MS_NAME.RENTAL]: rentalClient,
            [MS_NAME.SUPPORT]: supportClient,
        }
    }

    getMs(ms: MS_NAME): ClientProxy {
        const client = this.clients[ms];
        if (!client) throw new Error(`MS ${ms} not found`);
        return client;
    }
}