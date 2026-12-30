import { Module } from '@nestjs/common';
import { DatabaseModule } from './infrastructure/prisma/database.module';
import { IngestModule } from './modules/ingest/ingest.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [DatabaseModule, IngestModule, AnalyticsModule],
})
export class AppModule {}
