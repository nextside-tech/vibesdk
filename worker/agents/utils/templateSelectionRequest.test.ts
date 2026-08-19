import { describe, expect, it } from 'vitest';
import type { TemplateInfo } from '../../services/sandbox/sandboxTypes';
import { resolveRequestedTemplate } from './templateSelectionRequest';

const template = {
    name: 'nextside-cloudflare-v1',
    projectType: 'app',
    description: { selection: 'Nextside app', usage: 'Build an app' },
    disabled: false,
} satisfies TemplateInfo;

describe('resolveRequestedTemplate', () => {
    it('honors an explicit available template', () => {
        expect(resolveRequestedTemplate(template.name, [template])).toBe(template);
    });

    it('leaves auto selection to the model', () => {
        expect(resolveRequestedTemplate('auto', [template])).toBeUndefined();
    });

    it('fails closed for an unavailable explicit template', () => {
        expect(() => resolveRequestedTemplate('missing', [template])).toThrow(
            "Requested template 'missing' is not available",
        );
    });
});
