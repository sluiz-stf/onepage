import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticsController } from './analytics.controller';
import { CalculateKpisUseCase } from '../../application/use-cases/calculate-kpis.usecase';
import { HttpException } from '@nestjs/common';

describe('AnalyticsController', () => {
  let controller: AnalyticsController;
  let calculateKpisUseCase: CalculateKpisUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AnalyticsController],
      providers: [
        {
          provide: CalculateKpisUseCase,
          useValue: { execute: jest.fn() },
        },
      ],
    }).compile();

    controller = module.get<AnalyticsController>(AnalyticsController);
    calculateKpisUseCase =
      module.get<CalculateKpisUseCase>(CalculateKpisUseCase);
  });

  it('should throw if x-client-key header is missing', async () => {
    const req: any = { headers: {} };
    await expect(controller.getKpis(req, {})).rejects.toThrow(HttpException);
  });

  it('should return KPIs when header is provided', async () => {
    const req: any = { headers: { 'x-client-key': 'demo' } };
    const query = { someFilter: 'value' };
    const kpisResult = {
      horasTotais: 100,
      pfTotais: 10,
      horasPorPf: 10,
      taxaRetrabalho: 5,
    };
    (calculateKpisUseCase.execute as jest.Mock).mockResolvedValue(kpisResult);

    const result = await controller.getKpis(req, query);

    expect(calculateKpisUseCase.execute).toHaveBeenCalledWith('demo', query);
    expect(result).toEqual(kpisResult);
  });
});
