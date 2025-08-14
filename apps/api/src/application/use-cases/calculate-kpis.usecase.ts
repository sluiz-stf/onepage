import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma/prisma.service';

@Injectable()
export class CalculateKpisUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(clientKey: string, filters: any): Promise<any> {
    // Para simplificar, buscar todas as issues do clientKey
    const issues = await this.prisma.issue.findMany({
      where: { client_id: clientKey }
    });
    
    // Cálculo de KPIs
    const totalHoras = issues.reduce((acc, issue) => acc + issue.tempo_gasto, 0);
    const totalPf = issues.reduce((acc, issue) => acc + (issue.pf > 0 ? issue.pf : 0), 0);
    const horasPorPf = totalPf > 0 ? Number((totalHoras / totalPf).toFixed(2)) : 0;
    const totalHorasRetrabalho = issues
      .filter(issue => issue.retrabalho)
      .reduce((acc, issue) => acc + issue.tempo_gasto, 0);
    const taxaRetrabalho = totalHoras > 0 ? Number(((totalHorasRetrabalho / totalHoras) * 100).toFixed(2)) : 0;
    
    return {
      horasTotais: totalHoras,
      pfTotais: totalPf,
      horasPorPf: horasPorPf,
      taxaRetrabalho: taxaRetrabalho
    };
  }
}
