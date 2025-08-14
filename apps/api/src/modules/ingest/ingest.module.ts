import { Module } from '@nestjs/common';
import { IngestController } from './ingest.controller';
import { IngestCsvUseCase } from '../../application/use-cases/ingest-csv.usecase';
import { JiraCsvParserAdapter } from '../../infrastructure/adapters/jira-csv-parser.adapter';
import { IssueRepository } from '../../infrastructure/repositories/issue.repository';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';

@Module({
  controllers: [IngestController],
  providers: [
    IngestCsvUseCase,
    JiraCsvParserAdapter,
    IssueRepository,
    PrismaService
  ]
})
export class IngestModule {}
