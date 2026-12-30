import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
const round = (n: number) => Number(n.toFixed(2));
@Injectable()
export class CalculateKpisUseCase {
  constructor(private prisma: PrismaService) {}
  async execute(clientKey: string, filters: Record<string, string>) {
    const { projeto, sprint, operacao, periodo } = filters;
    if (
      [projeto, sprint, operacao, periodo].some(
        (x) => x !== undefined && typeof x !== 'string',
      )
    )
      throw new BadRequestException('Filtro inválido.');
    const date = periodo ? new Date(periodo) : null;
    if (date && (isNaN(+date) || date.toISOString().slice(0, 10) !== periodo))
      throw new BadRequestException('Data inválida.');
    const contains = (s: string) =>
      s
        ? {
            contains: s.replace(/[\\_%]/g, '\\$&'),
            mode: 'insensitive' as const,
          }
        : undefined;
    const issues = await this.prisma.issue.findMany({
      where: {
        client_id: clientKey,
        projeto: contains(projeto),
        sprint: contains(sprint),
        etapa: contains(operacao),
        criado_em: date
          ? { gte: date, lt: new Date(+date + 86400000) }
          : undefined,
      },
      orderBy: { chave: 'asc' },
    });
    let seconds = 0,
      pf = 0,
      rework = 0;
    const stages = new Map<string, { seconds: number; pf: number }>();
    const itensDetalhados = issues.map((i) => {
      const etapa = i.etapa || 'Sem etapa';
      const g = stages.get(etapa) || { seconds: 0, pf: 0 };
      g.seconds += i.tempo_gasto_seg;
      g.pf += i.pf;
      stages.set(etapa, g);
      seconds += i.tempo_gasto_seg;
      pf += i.pf;
      if (i.retrabalho) rework += i.tempo_gasto_seg;
      return {
        chave: i.chave,
        resumo: i.resumo,
        responsavel: i.responsavel,
        tipo: i.tipo,
        rotulos: i.labels,
        sprint: i.sprint,
        tempoGasto: i.tempo_gasto_seg / 3600,
        pf: i.pf,
        etapa,
        retrabalho: i.retrabalho,
        links: i.links || [],
      };
    });
    const groups = [...stages].sort((a, b) => b[1].seconds - a[1].seconds);
    const hours = groups.map(([etapa, g]) => ({
      etapa,
      horas: round(g.seconds / 3600),
    }));
    return {
      horasTotais: round(seconds / 3600),
      pfTotais: pf,
      horasPorPf: pf ? round(seconds / 3600 / pf) : null,
      taxaRetrabalho: seconds ? round((100 * rework) / seconds) : 0,
      produtividadePorEtapa: hours,
      distribuicaoHorasPorEtapa: hours,
      metasEtapas: [],
      adocaoSai: [],
      horasPorPfEtapa: groups
        .filter(([, g]) => g.pf)
        .map(([etapa, g]) => ({
          etapa,
          horasPorPf: round(g.seconds / 3600 / g.pf),
        })),
      itensDetalhados,
    };
  }
}
