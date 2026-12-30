import { PGlite } from '@electric-sql/pglite';
import { PGLiteSocketServer } from '@electric-sql/pglite-socket';
import { readFileSync } from 'node:fs';
import { start } from '../dist/main.js';
const db = new PGlite();
await db.exec(readFileSync('prisma/init.sql', 'utf8'));
const server = new PGLiteSocketServer({ db, host: '127.0.0.1', port: 55438 });
await server.start();
process.env.DATABASE_URL =
  'postgresql://postgres@127.0.0.1:55438/postgres?connection_limit=1&sslmode=disable';
process.env.BIND_HOST = '127.0.0.1';
const app = await start();
const url = await app.getUrl();
const file = new FormData();
file.append(
  'file',
  new Blob([readFileSync('apps/web/public/exemplo.csv')]),
  'demo.csv',
);
const r = await fetch(url + '/ingest/csv', {
  method: 'POST',
  headers: { 'X-Client-Key': 'demo' },
  body: file,
});
if (!r.ok) {
  console.error(await r.text());
  process.exit(1);
}
console.log('OnePage', url, '| Ctrl+C para encerrar');
if (process.argv.includes('--open') && process.platform === 'win32') {
 const {spawn} = await import('node:child_process')
 spawn('rundll32.exe',['url.dll,FileProtocolHandler', url],{windowsHide:true,stdio:'ignore'}).unref()
}
if (process.argv.includes('--check')) {
  try {
    await (await import('./check.mjs')).check(url);
  } finally {
    await app.close();
    await server.stop();
    await db.close();
  }
}
