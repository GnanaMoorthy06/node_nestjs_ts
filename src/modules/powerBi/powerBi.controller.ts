import { Controller, Get } from "@nestjs/common";
import { PowerBiService } from "./powerBi.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags('Power-Bi')
@Controller('/api/dataRetrievel/powerbi')

export class PowerBiController {

    constructor(private powerBiService: PowerBiService) { }

    @Get('/ProjectWidget')
    @ApiOperation({
        summary: 'Get data for Project Widget',
        // description: ''
    })
    async projectWidget() {
        return await this.powerBiService.projectWidgetService();
    }

    @Get('/ModelWidget')
    @ApiOperation({
        summary: 'Get data for Model Widget',
        // description: ''
    })
    async modelWidget() {
        return await this.powerBiService.modelWidgetService();
    }
}