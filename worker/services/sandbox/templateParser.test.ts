import { describe, expect, it } from 'vitest';
import { StructuredLogger } from '../../logger';
import { TemplateParser } from './templateParser';

describe('TemplateParser', () => {
    it('detects and renders the D1 placeholders used by the Nextside template', () => {
        const parser = new TemplateParser(new StructuredLogger('template-parser-test'));
        const source = JSON.stringify({
            d1_databases: [{
                binding: 'DB',
                database_name: '{{D1_DATABASE_NAME}}',
                database_id: '{{D1_DATABASE_ID}}',
            }],
        });

        expect(parser.detectPlaceholders(source)).toEqual([{
            placeholder: '{{D1_DATABASE_ID}}',
            resourceType: 'D1',
            binding: 'DB',
        }]);

        expect(parser.replacePlaceholders(source, {
            '{{D1_DATABASE_ID}}': 'database-id',
            '{{D1_DATABASE_NAME}}': 'database-name',
        })).toBe(JSON.stringify({
            d1_databases: [{
                binding: 'DB',
                database_name: 'database-name',
                database_id: 'database-id',
            }],
        }));
    });
});
