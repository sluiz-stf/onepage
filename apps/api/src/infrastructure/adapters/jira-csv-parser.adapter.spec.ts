import { JiraCsvParserAdapter } from './jira-csv-parser.adapter';

describe('JiraCsvParserAdapter', () => {
  let adapter: JiraCsvParserAdapter;

  beforeEach(() => {
    adapter = new JiraCsvParserAdapter();
  });

  it('should parse CSV and return records', async () => {
    const csvContent = `Tempo Gasto,Campo personalizado (Qtde PF/Horas),Chave\n7200,5,ISSUE-1`;
    const buffer = Buffer.from(csvContent);
    const records = await adapter.parse(buffer);

    expect(records).toBeInstanceOf(Array);
    expect(records.length).toBe(1);
    expect(records[0]).toHaveProperty('Tempo Gasto', '7200');
    expect(records[0]).toHaveProperty(
      'Campo personalizado (Qtde PF/Horas)',
      '5',
    );
  });

  it('should throw error if required columns are missing', async () => {
    const csvContent = `Other Column,Another Column\nvalue1,value2`;
    const buffer = Buffer.from(csvContent);

    await expect(adapter.parse(buffer)).rejects.toThrow(
      'CSV inválido: colunas obrigatórias não encontradas.',
    );
  });
});
