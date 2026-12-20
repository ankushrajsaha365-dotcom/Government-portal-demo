import { Controller, Get } from '@nestjs/common';
import { buildModuleStatus, ModuleStatusResponse } from '../../common/module-status';

@Controller('admin')
export class AdminController {
  @Get('status')
  getStatus(): ModuleStatusResponse {
    return buildModuleStatus('admin');
  }
}
