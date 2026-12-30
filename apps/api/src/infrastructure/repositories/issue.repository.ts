import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class IssueRepository {
  constructor(private prisma: PrismaService) {}
  async saveBatch(key: string, rows: Prisma.IssueCreateManyInput[]) {
    await this.prisma.$transaction([
      this.prisma.client.upsert({
        where: { key },
        create: { key, name: key },
        update: {},
      }),
      ...rows.map((data) =>
        this.prisma.issue.upsert({
          where: { client_id_chave: { client_id: key, chave: data.chave } },
          create: data,
          update: data,
        }),
      ),
    ]);
  }
}
