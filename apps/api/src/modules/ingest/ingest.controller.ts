import {
  Controller,
  Post,
  Req,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { IngestCsvUseCase } from '../../application/use-cases/ingest-csv.usecase';
import { Request } from 'express';
@Controller('ingest')
export class IngestController {
  constructor(private ingestCsvUseCase: IngestCsvUseCase) {}
  @Post('csv')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 0 },
    }),
  )
  async ingestCsv(
    @Req() req: Request,
    @UploadedFile() file: Pick<Express.Multer.File, 'buffer'>,
  ) {
    const key = req.headers['x-client-key'];
    if (typeof key !== 'string' || !key.trim() || !file?.buffer)
      throw new BadRequestException('Informe cliente e arquivo CSV.');
    try {
      await this.ingestCsvUseCase.execute(file.buffer, key);
      return { message: 'CSV processed successfully' };
    } catch (e) {
      if (e instanceof BadRequestException) throw e;
      throw new InternalServerErrorException('Falha ao gravar o lote.');
    }
  }
}
