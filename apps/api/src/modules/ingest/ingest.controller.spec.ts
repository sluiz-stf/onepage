import { Test, TestingModule } from '@nestjs/testing';
import { IngestController } from './ingest.controller';
import { IngestCsvUseCase } from '../../application/use-cases/ingest-csv.usecase';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('IngestController', () => {
  let controller: IngestController;
  let ingestCsvUseCase: IngestCsvUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IngestController],
      providers: [
        {
          provide: IngestCsvUseCase,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<IngestController>(IngestController);
    ingestCsvUseCase = module.get<IngestCsvUseCase>(IngestCsvUseCase);
  });

  it('should throw if x-client-key header is missing', async () => {
    const req: any = { headers: {} };
    const file = { buffer: Buffer.from('dummy') };
    await expect(controller.ingestCsv(req, file)).rejects.toThrow(
      HttpException,
    );
  });

  it('should process CSV successfully', async () => {
    const req: any = { headers: { 'x-client-key': 'demo' } };
    const file = { buffer: Buffer.from('dummy') };
    (ingestCsvUseCase.execute as jest.Mock).mockResolvedValueOnce(undefined);

    const result = await controller.ingestCsv(req, file);

    expect(ingestCsvUseCase.execute).toHaveBeenCalledWith(file.buffer, 'demo');
    expect(result).toEqual({ message: 'CSV processed successfully' });
  });

  it('should throw error when useCase fails', async () => {
    const req: any = { headers: { 'x-client-key': 'demo' } };
    const file = { buffer: Buffer.from('dummy') };
    const errorMessage = 'Parsing error';
    (ingestCsvUseCase.execute as jest.Mock).mockRejectedValueOnce(
      new Error(errorMessage),
    );

    await expect(controller.ingestCsv(req, file)).rejects.toThrow(
      HttpException,
    );
  });
});
