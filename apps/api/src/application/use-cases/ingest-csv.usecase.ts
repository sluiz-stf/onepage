import { Injectable, BadRequestException } from '@nestjs/common';
import { JiraCsvParserAdapter } from '../../infrastructure/adapters/jira-csv-parser.adapter';
import { IssueRepository } from '../../infrastructure/repositories/issue.repository';
@Injectable()
export class IngestCsvUseCase {
  constructor(
    private csvParser: JiraCsvParserAdapter,
    private issueRepository: IssueRepository,
  ) {}
  async execute(buffer: Buffer, key: string) {
    const seen = new Set<string>();
    const rows = (await this.csvParser.parse(buffer)).map((r, i) => {
      const fail = (msg: string): never => {
        throw new BadRequestException('Registro ' + (i + 1) + ' — ' + msg);
      };
      const integer = (s: string) =>
        /^\d+$/.test(s) && Number(s) <= 2147483647
          ? Number(s)
          : fail('Horas em segundos e PF devem ser inteiros não negativos.');
      const chave = r.Chave.trim();
      if (!chave || seen.has(chave)) fail('Chave vazia ou repetida.');
      seen.add(chave);
      const seconds = integer(r['Tempo Gasto']);
      const labels = (r['Rótulos'] || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      let links: string[] = [];
      try {
        links = JSON.parse(r.Links || '[]');
      } catch {
        fail('Links inválidos.');
      }
      if (!Array.isArray(links) || links.some((x) => typeof x !== 'string'))
        fail('Use uma lista JSON de links.');
      const date = r['Criado Em'];
      const criado_em = date ? new Date(date) : undefined;
      if (
        date &&
        (!/^\d{4}-\d\d-\d\d$/.test(date) ||
          !criado_em ||
          isNaN(+criado_em) ||
          criado_em.toISOString().slice(0, 10) !== date)
      )
        fail('Data inválida. Use AAAA-MM-DD.');
      return {
        client_id: key,
        chave,
        tipo: r.Tipo || 'Tarefa',
        resumo: r.Resumo || '',
        responsavel: r['Responsável'] || '',
        sprint: r.Sprint || '',
        tempo_gasto_seg: seconds,
        tempo_gasto: seconds / 3600,
        pf: integer(r['Campo personalizado (Qtde PF/Horas)'] || '0'),
        criado_em,
        labels,
        links,
        etapa: r.Etapa || null,
        projeto: r.Projeto || null,
        retrabalho: r.Tipo === 'Defeito' || labels.includes('Debito_Tecnico'),
      };
    });
    await this.issueRepository.saveBatch(key, rows);
  }
}
