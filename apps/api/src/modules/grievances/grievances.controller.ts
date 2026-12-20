import { Controller, Get } from '@nestjs/common';
import { buildModuleStatus, ModuleStatusResponse } from '../../common/module-status';

@Controller('grievances')
export class GrievancesController {
  @Get('status')
  getStatus(): ModuleStatusResponse {
    return buildModuleStatus('grievances');
  }
}
