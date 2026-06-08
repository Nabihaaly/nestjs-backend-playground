import { Controller, Get } from '@nestjs/common';
import { AmnaService } from './amna.service';

@Controller('amna')
export class AmnaController {
    constructor(private amnaService: AmnaService) {}

    @Get()
    getHello(): string {
        return this.amnaService.getHello();
    }
}
