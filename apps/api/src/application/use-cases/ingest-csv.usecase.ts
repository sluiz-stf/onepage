import { Injectable } from '@nestjs/common';
import { JiraCsvParserAdapter } from '../../../infrastructure/adapters/jira-csv-parser.adapter';
import { IssueRepository } from '../../../infrastructure/repositories/issue.repository';

@Injectable()
export class IngestCsvUseCase {
  constructor(
    private readonly csvParser: JiraCsvParserAdapter,
    private readonly issueRepository: IssueRepository
  ) {}

  async execute(fileBuffer: Buffer, clientKey: string): Promise<void> {
    // Parse CSV file using adapter
    const issues = await this.csvParser.parse(fileBuffer);
    
    // Normalize each issue: convert tempo_gasto_seg from seconds to hours, set PF e verificação de retrabalho
    const normalizedIssues = issues.map((issue) => {
      // Conversão: segundos para horas (2 casas decimais)
      const tempoGastoHoras = parseFloat((Number(issue['Tempo Gasto']) / 3600).toFixed(2));
      
      // Captura o valor do campo IC (pode vir com nomes variados, mas para exemplo usamos "Campo personalizado (Qtde PF/Horas)")
      const icValue = issue['Campo personalizado (Qtde PF/Horas)'];
      
      // Verificação de retrabalho: se tipo é 'Defeito' ou se contém label 'Debito_Tecnico'
      const retrabalho = issue['Tipo'] === 'Defeito' || (issue['Rótulos'] && issue['Rótulos'].includes('Debito_Tecnico'));

      return {
        client_id: clientKey,
        chave: issue['Chave'],
        tipo: issue['Tipo'],
        resumo: issue['Resumo'],
        responsavel: issue['Responsável'],
        sprint: issue['Sprint'],
        tempo_gasto_seg: Number(issue['Tempo Gasto']),
        tempo_gasto: tempoGastoHoras,
        pf: icValue ? Number(icValue) : 0,
        criado_em: issue['Criado Em'],
        labels: issue['Rótulos'] ? issue['Rótulos'].split(/,\s*/) : [],
        links: issue['Links'] ? JSON.parse(issue['Links']) : [],
        // Para simplicidade, a lógica de classificação de etapa pode ser adicionada aqui conforme regras do cliente
        etapa: issue['Etapa'] || null,
        retrabalho: retrabalho,
        projeto: issue['Projeto'] || null
      };
    });
    
    // Persistir cada issue no repositório
    for (const issue of normalizedIssues) {
      await this.issueRepository.create(issue);
    }
  }
}
