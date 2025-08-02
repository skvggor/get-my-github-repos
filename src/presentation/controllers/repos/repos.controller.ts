import { Controller, Get } from '@nestjs/common';

import { GetReposService } from '@/application/services/get-repos.service';

@Controller('api')
export class ReposController {
  constructor(readonly getReposService: GetReposService) {}

  @Get('repos')
  getRepos() {
    return this.getReposService.execute({ userName: 'skvggor' });
  }
}
