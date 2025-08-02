import { Module } from '@nestjs/common';

import { ApplicationServiceModule } from '@/application/services/application-service.module';
import { PresentationModule } from '@/presentation/presentation.module';

@Module({
  imports: [PresentationModule, ApplicationServiceModule],
})
export class AppModule {}
