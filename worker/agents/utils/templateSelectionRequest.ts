import type { TemplateInfo } from '../../services/sandbox/sandboxTypes';

export function resolveRequestedTemplate(
    requestedTemplate: string | undefined,
    availableTemplates: TemplateInfo[],
): TemplateInfo | null | undefined {
    const requestedName = requestedTemplate?.trim();
    if (!requestedName || requestedName === 'auto') return undefined;
    if (requestedName === 'scratch') return null;

    const requested = availableTemplates.find(
        (template) => template.name === requestedName,
    );
    if (!requested) {
        throw new Error(`Requested template '${requestedName}' is not available`);
    }

    return requested;
}
