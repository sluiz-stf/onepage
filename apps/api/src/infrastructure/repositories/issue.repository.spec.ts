import { IssueRepository } from './issue.repository';
import { PrismaService } from '../prisma/prisma.service';

describe('IssueRepository', () => {
  let issueRepository: IssueRepository;
  let prismaService: PrismaService;

  beforeEach(() => {
    prismaService = {
      issue: {
        create: jest.fn()
      }
    } as any as PrismaService;
    issueRepository = new IssueRepository(prismaService);
  });

  it('should call prisma.issue.create with correct data', async () => {
    const issueData = {
      client_id: 'PROCEMPA',
      chave: 'ISSUE-1',
      tipo: 'Bug',
      resumo: 'Test Issue',
      responsavel: 'User1',
      sprint: 'Sprint 1',
      tempo_gasto_seg: 7200,
      tempo_gasto: 2,
      pf: 5,
      criado_em: '2023-10-10',
      labels: ['Debito_Tecnico'],
      links: [],
      etapa: 'Desenvolvimento',
      retrabalho: true,
      projeto: 'Proj1'
    };

    (prismaService.issue.create as jest.Mock).mockResolvedValue(issueData);

    const result = await issueRepository.create(issueData);

    expect(prismaService.issue.create).toHaveBeenCalledWith({
      data: {
        client_id: issueData.client_id,
        chave: issueData.chave,
        tipo: issueData.tipo,
        resumo: issueData.resumo,
        responsavel: issueData.responsavel,
        sprint: issueData.sprint,
        tempo_gasto_seg: Number(issueData.tempo_gasto_seg),
        tempo_gasto: issueData.tempo_gasto,
        pf: issueData.pf,
        criado_em: issueData.criado_em ? new Date(issueData.criado_em) : expect.any(Date),
        labels: issueData.labels,
        links: issueData.links,
        etapa: issueData.etapa,
        retrabalho: issueData.retrabalho,
        projeto: issueData.projeto
      }
    });

    expect(result).toEqual(issueData);
  });
});
