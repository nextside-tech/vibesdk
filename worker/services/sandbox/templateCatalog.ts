import type { TemplateInfo } from './sandboxTypes';

export const filterSelectableTemplates = (
    templates: TemplateInfo[],
): TemplateInfo[] => templates.filter((template) => !template.disabled);
