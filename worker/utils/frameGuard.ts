/**
 * Applies frame denial to a response that did not pass through the Hono
 * `secureHeaders` middleware — notably the static asset path in `worker/index.ts`,
 * which returns `env.ASSETS.fetch(request)` directly.
 *
 * The response is cloned because `fetch`-derived responses carry immutable headers.
 */
const FRAME_ANCESTORS_DIRECTIVE = "frame-ancestors 'none'";

export function denyFraming(response: Response): Response {
	const headers = new Headers(response.headers);
	headers.set('X-Frame-Options', 'DENY');

	const existing = headers.get('Content-Security-Policy');
	if (!existing) {
		headers.set('Content-Security-Policy', FRAME_ANCESTORS_DIRECTIVE);
	} else if (!existing.includes('frame-ancestors')) {
		headers.set('Content-Security-Policy', `${existing}; ${FRAME_ANCESTORS_DIRECTIVE}`);
	}

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
}
