// Route-level guard helpers and typed route states

export type AuthStatus = 'authenticated' | 'unauthenticated' | 'loading' | 'forbidden';

export interface AuthState {
  status: AuthStatus;
  // Optional roles or permissions from the authentication source — kept out of source secrets
  roles?: string[];
  userId?: string;
}

export type GuardResult = { allow: true } | { allow: false; redirectTo?: string; reason?: string };

export function guardAuthenticated(state: AuthState): GuardResult {
  if (state.status === 'loading') return { allow: false, redirectTo: '/loading', reason: 'auth-loading' };
  if (state.status === 'forbidden') return { allow: false, redirectTo: '/forbidden', reason: 'auth-forbidden' };
  if (state.status === 'authenticated') return { allow: true };
  return { allow: false, redirectTo: '/login', reason: 'not-authenticated' };
}

export function guardUnauthenticated(state: AuthState): GuardResult {
  if (state.status === 'loading') return { allow: false, redirectTo: '/loading', reason: 'auth-loading' };
  if (state.status === 'unauthenticated') return { allow: true };
  if (state.status === 'forbidden') return { allow: false, redirectTo: '/forbidden', reason: 'auth-forbidden' };
  // If already authenticated, redirect to home
  return { allow: false, redirectTo: '/', reason: 'already-authenticated' };
}

export function guardLoading(state: AuthState): GuardResult {
  if (state.status === 'loading') return { allow: true };
  return { allow: false, redirectTo: state.status === 'authenticated' ? '/' : '/login', reason: 'not-loading' };
}

export function guardForbidden(state: AuthState): GuardResult {
  if (state.status === 'forbidden') return { allow: true };
  return { allow: false, redirectTo: '/', reason: 'not-forbidden' };
}
