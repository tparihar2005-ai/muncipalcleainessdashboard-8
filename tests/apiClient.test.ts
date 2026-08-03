// Unit tests for API client error handling using the development mock adapter

import assert from 'assert';
import { createMockAdapter, jsonResponse, errorResponse } from '../src/api/mockAdapter';
import { ApiClient } from '../src/api/client';

async function run() {
  const handlers = {
    'GET /ok': jsonResponse(200, { hello: 'world' }),
    'GET /not-found': errorResponse(404, 'not found'),
  };

  const adapter = createMockAdapter({ handlers, defaultDelayMs: 0 });
  const client = new ApiClient({ adapter });

  // successful response
  const ok = await client.get('/ok');
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.data, { hello: 'world' });

  // error response should throw an ApiError with status
  let threw = false;
  try {
    await client.get('/not-found');
  } catch (err: any) {
    threw = true;
    assert.equal(err.status, 404);
    assert.equal(err.message, 'not found');
  }
  assert.equal(threw, true, 'expected client.get to throw for 404 mock');

  console.log('apiClient tests passed');
}

if (require.main === module) run();

export default run;
