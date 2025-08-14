import { Module } from '@nestjs/common';
import { IngestModule } from './modules/ingest/ingest.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [
    IngestModule,
    AnalyticsModule
  ]
})
export class AppModule {}
