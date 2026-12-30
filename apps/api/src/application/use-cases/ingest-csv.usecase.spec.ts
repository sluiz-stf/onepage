import { IngestCsvUseCase } from './ingest-csv.usecase';

describe('IngestCsvUseCase', () => {
  let useCase: IngestCsvUseCase;
  const csvParser = { parse: jest.fn() };
  const issueRepository = { saveBatch: jest.fn() };

  beforeEach(() => {
    useCase = new IngestCsvUseCase(csvParser as any, issueRepository as any);
  });

  it('should parse CSV and create issues', async () => {
    // Dummy CSV issues data
    const dummyCsvIssues = [
      {
        'Tempo Gasto': '7200',
        'Campo personalizado (Qtde PF/Horas)': '5',
        Chave: 'ISSUE-1',
        Tipo: 'Bug',
        Resumo: 'Test issue',
        Responsável: 'User1',
        Sprint: 'Sprint 1',
        'Criado Em': '2023-10-10',
        Rótulos: 'Debito_Tecnico',
        Links: '[]',
        Etapa: 'Desenvolvimento',
        Projeto: 'Proj1',
      },
    ];

    csvParser.parse.mockResolvedValue(dummyCsvIssues);
    issueRepository.saveBatch.mockResolvedValue(null);

    const fileBuffer = Buffer.from('dummy');
    const clientKey = 'demo';

    await useCase.execute(fileBuffer, clientKey);

    expect(csvParser.parse).toHaveBeenCalledWith(fileBuffer);
    expect(issueRepository.saveBatch).toHaveBeenCalledTimes(
      dummyCsvIssues.length,
    );

    const expectedNormalizedIssue = {
      client_id: clientKey,
      chave: dummyCsvIssues[0]['Chave'],
      tipo: dummyCsvIssues[0]['Tipo'],
      resumo: dummyCsvIssues[0]['Resumo'],
      responsavel: dummyCsvIssues[0]['Responsável'],
      sprint: dummyCsvIssues[0]['Sprint'],
      tempo_gasto_seg: Number(dummyCsvIssues[0]['Tempo Gasto']),
      tempo_gasto: parseFloat(
        (Number(dummyCsvIssues[0]['Tempo Gasto']) / 3600).toFixed(2),
      ),
      pf: Number(dummyCsvIssues[0]['Campo personalizado (Qtde PF/Horas)']),
      criado_em: new Date(dummyCsvIssues[0]['Criado Em']),
      labels: dummyCsvIssues[0]['Rótulos'].split(/,\s*/),
      links: JSON.parse(dummyCsvIssues[0]['Links']),
      etapa: dummyCsvIssues[0]['Etapa'] || null,
      retrabalho:
        dummyCsvIssues[0]['Tipo'] === 'Defeito' ||
        (dummyCsvIssues[0]['Rótulos'] &&
          dummyCsvIssues[0]['Rótulos'].includes('Debito_Tecnico')),
      projeto: dummyCsvIssues[0]['Projeto'] || null,
    };

    expect(issueRepository.saveBatch).toHaveBeenCalledWith(clientKey, [
      expectedNormalizedIssue,
    ]);
  });
});
