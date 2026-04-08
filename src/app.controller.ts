import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  healthCheck() {
    return {
      service: 'delivery-management',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
