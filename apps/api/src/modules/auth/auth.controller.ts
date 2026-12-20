import { Controller, Get } from '@nestjs/common';
import { buildModuleStatus, ModuleStatusResponse } from '../../common/module-status';

@Controller('auth')
export class AuthController {
  @Get('status')
  getStatus(): ModuleStatusResponse {
    return buildModuleStatus('auth');
  }
}
