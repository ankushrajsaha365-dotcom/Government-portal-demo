import { Controller, Get } from '@nestjs/common';
import { buildModuleStatus, ModuleStatusResponse } from '../../common/module-status';

@Controller('schemes')
export class SchemesController {
  @Get('status')
  getStatus(): ModuleStatusResponse {
    return buildModuleStatus('schemes');
  }
}
