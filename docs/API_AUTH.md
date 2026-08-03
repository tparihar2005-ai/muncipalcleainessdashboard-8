API authentication integration (design notes)

This project includes a typed API client and a development mock adapter. The client is adapter-driven so the authentication mechanism can be plugged in at the adapter or client layer without changing route code.

How to plug a real authentication mechanism in later:

- Adapter-level auth
  - Implement an ApiAdapter that attaches an Authorization header (Bearer token or other scheme) on each request before performing the network call. The adapter can accept a token provider function that returns the current token (or a promise resolving to it) so token refresh flows can be performed centrally.
  - Example signature (pseudocode):
    - createHttpAdapter({ baseUrl, getAuthToken }) => implements request() and sets headers.Authorization = `Bearer ${await getAuthToken()}`

- Client-level auth
  - Alternatively, wrap the ApiClient with a decorator that injects auth headers on demand before calling client.request(). This keeps adapters generic and places auth responsibility next to client usage.

- Route guards and auth state
  - Route-level guards use a simple AuthState type (status: 'loading'|'authenticated'|'unauthenticated'|'forbidden'). The real auth module should map its state to this shape so the guard helpers can remain framework-agnostic.

Security notes (very important):
- Do NOT commit secrets, tokens, or environment-specific role mappings to the repository. Provide roles and environment-specific configuration via environment variables or your secrets manager.
- An example env file is provided at src/config/.env.example — copy values to an actual .env (or set them in your CI/CD) and keep the real .env out of source control.

Testing with the mock adapter
- The development mock adapter (src/api/mockAdapter.ts) allows tests and local development to run without a real backend. It supports per-path+method handlers and can simulate errors and delays.

Future considerations
- When adding a refresh-token flow, prefer having a single adapter responsible for refreshing and queuing requests while refresh is in progress. This centralizes the complexity and keeps higher-level code (route guards, components) simple.
