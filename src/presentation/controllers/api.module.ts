import { Module } from '@nestjs/common';

import { GetReposService } from '@/application/services/get-repos.service';

import { ReposController } from '@/presentation/controllers/repos/repos.controller';

@Module({
  imports: [],
  providers: [GetReposService],
  controllers: [ReposController],
})
export class ApiModule {}
