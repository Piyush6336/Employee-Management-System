import { test } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

test('health is public and employee endpoints require authentication', async () => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    assert.equal((await fetch(`${base}/api/health`)).status, 200);
    assert.equal((await fetch(`${base}/api/employees`)).status, 401);
    assert.equal((await fetch(`${base}/api/missing`)).status, 404);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
