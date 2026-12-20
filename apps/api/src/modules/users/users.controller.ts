import { Controller, Get } from '@nestjs/common';
import { buildModuleStatus, ModuleStatusResponse } from '../../common/module-status';

@Controller('users')
export class UsersController {
  @Get('status')
  getStatus(): ModuleStatusResponse {
    return buildModuleStatus('users');
  }
}
