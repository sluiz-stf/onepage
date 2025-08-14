import { Controller, Post, Req, UploadedFile, UseInterceptors, HttpException, HttpStatus } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { IngestCsvUseCase } from '../../application/use-cases/ingest-csv.usecase';
import { Request } from 'express';

@Controller('ingest')
export class IngestController {
  constructor(private readonly ingestCsvUseCase: IngestCsvUseCase) {}

  @Post('csv')
  @UseInterceptors(FileInterceptor('file'))
  async ingestCsv(@Req() req: Request, @UploadedFile() file: Express.Multer.File) {
    const clientKey = req.headers['x-client-key'] as string;
    if (!clientKey) {
      throw new HttpException('X-Client-Key header is required', HttpStatus.BAD_REQUEST);
    }

    try {
      await this.ingestCsvUseCase.execute(file.buffer, clientKey);
      return { message: 'CSV processed successfully' };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }
}
