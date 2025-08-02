import { Module } from '@nestjs/common';

import { ApiModule } from '@/presentation/controllers/api.module';

@Module({
  imports: [ApiModule],
})
export class PresentationModule {}
