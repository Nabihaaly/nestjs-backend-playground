import { Injectable } from '@nestjs/common';

@Injectable()
export class AmnaService {
    getHello(): string {
        return 'Hello World!';
    }
}
