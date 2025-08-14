import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IssueRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(issue: any): Promise<any> {
    return this.prisma.issue.create({
      data: {
        client_id: issue.client_id,
        chave: issue.chave,
        tipo: issue.tipo,
        resumo: issue.resumo,
        responsavel: issue.responsavel,
        sprint: issue.sprint,
        tempo_gasto_seg: Number(issue.tempo_gasto_seg),
        tempo_gasto: issue.tempo_gasto,
        pf: issue.pf,
        criado_em: issue.criado_em ? new Date(issue.criado_em) : new Date(),
        labels: issue.labels,
        links: issue.links,
        etapa: issue.etapa,
        retrabalho: issue.retrabalho,
        projeto: issue.projeto
      }
    });
  }
}
