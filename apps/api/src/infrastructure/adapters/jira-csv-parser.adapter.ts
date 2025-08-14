import { Injectable } from '@nestjs/common';
import * as csv from 'csv-parse';
import { promisify } from 'util';
import stream from 'stream';

@Injectable()
export class JiraCsvParserAdapter {
  async parse(buffer: Buffer): Promise<any[]> {
    const records: any[] = [];
    const parser = csv.parse({ columns: true, skip_empty_lines: true });
    const pipeline = promisify(stream.pipeline);
    const readable = stream.Readable.from(buffer.toString());
    
    await pipeline(
      readable,
      parser,
      async function* (source) {
        for await (const chunk of source) {
          records.push(chunk);
        }
      }
    );

    // Validação simplificada: verificar se há colunas obrigatórias conforme substrings
    if (records.length > 0) {
      const header = Object.keys(records[0]).join(' ').toLowerCase();
      if (!header.includes('tempo gasto') || !header.includes('campo personalizado')) {
        throw new Error('CSV inválido: colunas obrigatórias não encontradas.');
      }
    }
    
    return records;
  }
}
