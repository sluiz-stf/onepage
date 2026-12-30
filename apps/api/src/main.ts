import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { AppModule } from './app.module';
export async function start(port = Number(process.env.PORT || 3100)) {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(process.cwd(), 'apps/web/dist'));
  app.enableShutdownHooks();
  await app.listen(port, process.env.BIND_HOST || '127.0.0.1');
  return app;
}
if (require.main === module) void start();
