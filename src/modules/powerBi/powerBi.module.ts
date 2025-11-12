import { Module } from "@nestjs/common";
import { PowerBiController } from "./powerBi.controller";
import { PowerBiService } from "./powerBi.service";

@Module({
    controllers: [PowerBiController],
    providers: [PowerBiService],
})

export class PowerBiModule {}