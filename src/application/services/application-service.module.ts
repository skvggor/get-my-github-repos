import { Module } from '@nestjs/common';

import { GetReposService } from '@/application/services/get-repos.service';

@Module({
  providers: [GetReposService],
  exports: [GetReposService],
})
export class ApplicationServiceModule {}
