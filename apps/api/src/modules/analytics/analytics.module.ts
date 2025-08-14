import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { CalculateKpisUseCase } from '../../application/use-cases/calculate-kpis.usecase';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';

@Module({
  controllers: [AnalyticsController],
  providers: [
    CalculateKpisUseCase,
    PrismaService
  ]
})
export class AnalyticsModule {}
