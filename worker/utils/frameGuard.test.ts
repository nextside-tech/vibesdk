import { describe, expect, it } from 'vitest';
import { denyFraming } from './frameGuard';

describe('denyFraming', () => {
	it('adds frame denial headers to an immutable asset response', () => {
		const asset = new Response('<html></html>', {
			status: 200,
			headers: { 'content-type': 'text/html' },
		});
		const guarded = denyFraming(asset);

		expect(guarded.headers.get('X-Frame-Options')).toBe('DENY');
		expect(guarded.headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'");
		expect(guarded.headers.get('content-type')).toBe('text/html');
		expect(guarded.status).toBe(200);
	});

	it('preserves the body', async () => {
		const guarded = denyFraming(new Response('payload', { status: 404, statusText: 'Not Found' }));

		expect(await guarded.text()).toBe('payload');
		expect(guarded.status).toBe(404);
		expect(guarded.statusText).toBe('Not Found');
	});

	it('appends the directive to an existing policy without duplicating it', () => {
		const withPolicy = new Response('', {
			headers: { 'content-security-policy': "default-src 'self'" },
		});
		const guarded = denyFraming(withPolicy);
		const policy = guarded.headers.get('Content-Security-Policy') ?? '';

		expect(policy).toContain("default-src 'self'");
		expect(policy.match(/frame-ancestors/g)).toHaveLength(1);
	});

	it('does not duplicate the directive when it is already present', () => {
		const guarded = denyFraming(
			new Response('', { headers: { 'content-security-policy': "frame-ancestors 'none'" } }),
		);

		expect(guarded.headers.get('Content-Security-Policy')?.match(/frame-ancestors/g)).toHaveLength(1);
	});
});
