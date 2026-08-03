// Unit tests for route guards. These are simple, framework-agnostic tests using node's assert.

import assert from 'assert';
import { AuthState, guardAuthenticated, guardUnauthenticated, guardLoading, guardForbidden } from '../src/router/routeGuards';

function run() {
  // loading state
  let s: AuthState = { status: 'loading' };
  assert.equal(guardAuthenticated(s).allow, false, 'loading should block authenticated guard');
  assert.equal(guardUnauthenticated(s).allow, false, 'loading should block unauthenticated guard');
  assert.equal(guardLoading(s).allow, true, 'loading guard should allow loading');

  // unauthenticated state
  s = { status: 'unauthenticated' };
  assert.equal(guardAuthenticated(s).allow, false, 'unauthenticated should be blocked by authenticated guard');
  assert.equal(guardUnauthenticated(s).allow, true, 'unauthenticated allowed by unauthenticated guard');

  // authenticated state
  s = { status: 'authenticated', userId: 'u1' };
  assert.equal(guardAuthenticated(s).allow, true, 'authenticated should be allowed by authenticated guard');
  assert.equal(guardUnauthenticated(s).allow, false, 'authenticated should be blocked by unauthenticated guard');

  // forbidden state
  s = { status: 'forbidden' };
  assert.equal(guardForbidden(s).allow, true, 'forbidden guard should allow forbidden state');
  assert.equal(guardAuthenticated(s).allow, false, 'forbidden is blocked for authenticated guard');

  console.log('routeGuards tests passed');
}

if (require.main === module) run();

export default run;
