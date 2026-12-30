import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { CalculateKpisUseCase } from '../../application/use-cases/calculate-kpis.usecase';
@Module({
  controllers: [AnalyticsController],
  providers: [CalculateKpisUseCase],
})
export class AnalyticsModule {}
