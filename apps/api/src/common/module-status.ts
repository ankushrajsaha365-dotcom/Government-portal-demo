export interface ModuleStatusResponse {
  module: string;
  status: 'scaffolded';
}

export function buildModuleStatus(module: string): ModuleStatusResponse {
  return { module, status: 'scaffolded' };
}
