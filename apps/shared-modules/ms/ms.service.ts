import { Injectable, Inject } from "@nestjs/common";
import { MS_NAME } from "./ms.enum";
import { ClientProxy } from "@nestjs/microservices";

@Injectable()
export class MsService {
    constructor(
        @Inject(MS_NAME.IAM) private readonly iamClient: ClientProxy,
        @Inject(MS_NAME.NOTIFICATION) private readonly notificationClient: ClientProxy,
        @Inject(MS_NAME.RENTAL) private readonly rentalClient: ClientProxy,
        @Inject(MS_NAME.SUPPORT) private readonly supportClient: ClientProxy,
    ) { }
}