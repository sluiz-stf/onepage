import { Injectable, BadRequestException } from '@nestjs/common';
import { parse } from 'csv-parse/sync';
@Injectable()
export class JiraCsvParserAdapter {
  async parse(buffer: Buffer): Promise<Record<string, string>[]> {
    let rows: Record<string, string>[];
    try {
      rows = parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer), {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        bom: true,
        group_columns_by_name: true,
      });
    } catch {
      throw new BadRequestException(
        'CSV inválido. Use UTF-8 e vírgulas como separador.',
      );
    }
    if (
      !rows.length ||
      !['Chave', 'Tempo Gasto', 'Campo personalizado (Qtde PF/Horas)'].every(
        (k) => Object.hasOwn(rows[0], k),
      )
    )
      throw new BadRequestException(
        'CSV inválido: colunas obrigatórias não encontradas.',
      );
    if (rows.length > 2000 || Object.values(rows[0]).some(Array.isArray))
      throw new BadRequestException(
        'Use até 2.000 linhas e cabeçalhos únicos.',
      );
    return rows;
  }
}
