import assert from 'node:assert/strict';
import { readFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
export async function check(url) {
  const query = async (q = '', key = 'demo') =>
    (
      await fetch(url + '/analytics/kpis?' + q, {
        headers: { 'X-Client-Key': key },
      })
    ).json();
  const k = await query();
  assert.deepEqual(
    [
      k.horasTotais,
      k.pfTotais,
      k.horasPorPf,
      k.taxaRetrabalho,
      k.itensDetalhados.length,
    ],
    [110, 34, 3.24, 9.09, 12],
  );
  assert.equal((await query('projeto=Loja')).horasTotais, 52);
  assert.equal((await query('periodo=2026-01-16')).horasTotais, 14);
  assert.equal((await query('sprint=2&operacao=Entrega')).horasTotais, 6);
  assert.equal((await query('', 'local')).itensDetalhados.length, 0);
  const upload = async (s) => {
    const form = new FormData();
    form.append('file', new Blob([s]), 'check.csv');
    return (
      await fetch(url + '/ingest/csv', {
        method: 'POST',
        headers: { 'X-Client-Key': 'demo' },
        body: form,
      })
    ).status;
  };
  const csv = readFileSync('apps/web/public/exemplo.csv', 'utf8');
  assert.equal(await upload(csv), 201);
  assert.deepEqual(await query(), k);
  assert.equal(
    await upload(csv.replace('OP-01', 'OP-99').replace('OP-12', 'OP-11')),
    400,
  );
  assert.equal(await upload(csv.replace('28800', '-1')), 400);
  assert.deepEqual(await query(), k);
  console.log('API checks passed');
  if (!process.argv.includes('--browser')) return;
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 950 },
    });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(url);
    await page.getByText('OP-01', { exact: true }).waitFor();
    mkdirSync('docs', { recursive: true });
    await page.screenshot({ path: 'docs/dashboard.png', fullPage: true });
    await page.getByRole('button', { name: 'Próxima' }).click();
    await page.getByText('OP-12', { exact: true }).waitFor();
    await page.locator('#projeto').fill('Loja');
    await page.getByText('52', { exact: true }).waitFor();
    await page
      .locator('input[type=file]')
      .setInputFiles('apps/web/public/exemplo.csv');
    await page.getByText(/Importação concluída/).waitFor();
    await page.getByText('OP-01', { exact: true }).waitFor();
    assert.equal(await page.locator('#cliente').inputValue(), 'local');
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
    assert.deepEqual(errors, []);
    console.log('Edge checks passed');
  } finally {
    await browser.close();
  }
}
