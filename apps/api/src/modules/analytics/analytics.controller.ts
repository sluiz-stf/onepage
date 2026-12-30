import {
  Controller,
  Get,
  Query,
  Req,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { CalculateKpisUseCase } from '../../application/use-cases/calculate-kpis.usecase';
import { Request } from 'express';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly calculateKpisUseCase: CalculateKpisUseCase) {}

  @Get('kpis')
  async getKpis(@Req() req: Request, @Query() query: any) {
    const clientKey = req.headers['x-client-key'] as string;
    if (!clientKey) {
      throw new HttpException(
        'X-Client-Key header is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const kpis = await this.calculateKpisUseCase.execute(clientKey, query);
    return kpis;
  }

  // Outros endpoints para charts, items e exportação CSV podem ser adicionados de forma semelhante
}
