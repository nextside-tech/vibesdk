import { describe, expect, it } from 'vitest';
import type { TemplateInfo } from './sandboxTypes';
import { filterSelectableTemplates } from './templateCatalog';

const template = (name: string, disabled: boolean): TemplateInfo => ({
    name,
    projectType: 'app',
    description: { selection: name, usage: name },
    disabled,
});

describe('filterSelectableTemplates', () => {
    it('keeps enabled Nextside templates and excludes disabled templates', () => {
        const enabled = template('nextside-cloudflare-v1', false);
        const disabled = template('c-code-next-runner', true);

        expect(filterSelectableTemplates([enabled, disabled])).toEqual([enabled]);
    });
});
