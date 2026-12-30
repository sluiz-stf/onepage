import { IssueRepository } from './issue.repository';
it('writes client and issues in one transaction by compound key', async () => {
  const db = {
    client: { upsert: jest.fn(() => 1) },
    issue: { upsert: jest.fn(() => 2) },
    $transaction: jest.fn(),
  };
  const row = { client_id: 'demo', chave: 'A' };
  await new IssueRepository(db as any).saveBatch('demo', [row as any]);
  expect(db.issue.upsert).toHaveBeenCalledWith({
    where: { client_id_chave: row },
    create: row,
    update: row,
  });
  expect(db.$transaction).toHaveBeenCalledWith([1, 2]);
});
