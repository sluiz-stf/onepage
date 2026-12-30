import { CalculateKpisUseCase } from './calculate-kpis.usecase';

describe('CalculateKpisUseCase', () => {
  let useCase: CalculateKpisUseCase;
  let prismaService: any;

  beforeEach(() => {
    prismaService = {
      issue: {
        findMany: jest.fn(),
      },
    };
    useCase = new CalculateKpisUseCase(prismaService);
  });

  it('should calculate KPIs correctly', async () => {
    const issues = [
      { tempo_gasto_seg: 36000, pf: 2, retrabalho: false },
      { tempo_gasto_seg: 72000, pf: 3, retrabalho: true },
      { tempo_gasto_seg: 108000, pf: 0, retrabalho: false },
    ];
    prismaService.issue.findMany.mockResolvedValue(issues);

    const result = await useCase.execute('demo', {});

    const totalHoras = 10 + 20 + 30;
    const totalPf = 2 + 3; // ignoring pf 0
    const horasPorPf = Number((totalHoras / totalPf).toFixed(2));
    const totalHorasRetrabalho = 20;
    const taxaRetrabalho = Number(
      ((totalHorasRetrabalho / totalHoras) * 100).toFixed(2),
    );

    expect(result).toMatchObject({
      horasTotais: totalHoras,
      pfTotais: totalPf,
      horasPorPf,
      taxaRetrabalho,
    });
  });
});
