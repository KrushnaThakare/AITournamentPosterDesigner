export function resolveDataBindings(
  template: string,
  data: Record<string, unknown>,
): string {
  return template.replace(/\{\{([^}]+)\}\}/g, (_, path: string) => {
    const keys = path.trim().split('.');
    let value: unknown = data;
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = (value as Record<string, unknown>)[key];
      } else {
        return '';
      }
    }
    return value != null ? String(value) : '';
  });
}

export function getNestedValue(
  data: Record<string, unknown>,
  path: string,
): unknown {
  const keys = path.split('.');
  let value: unknown = data;
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = (value as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return value;
}

export function buildPosterData(
  tournament: Record<string, unknown>,
  extras: Record<string, unknown> = {},
): Record<string, unknown> {
  return {
    tournament,
    ...extras,
    tournamentName: tournament.name,
    venue: tournament.venue,
    date: tournament.startDate,
  };
}
