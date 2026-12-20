import { Controller, Get } from '@nestjs/common';
import { buildModuleStatus, ModuleStatusResponse } from '../../common/module-status';

@Controller('notifications')
export class NotificationsController {
  @Get('status')
  getStatus(): ModuleStatusResponse {
    return buildModuleStatus('notifications');
  }
}
