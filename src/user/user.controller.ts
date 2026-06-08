import { Controller, Get } from '@nestjs/common';

@Controller('user') //Decorator, user -> route
export class UserController {
    @Get() 
    getUser(): string {
        return 'User data fetch successfully';
    }
}
