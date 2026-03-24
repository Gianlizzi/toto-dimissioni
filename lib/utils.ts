export function formatOdds(value: number) {
  return value.toFixed(2);
}

export function formatPercent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

export function formatRelativeDate(date: string) {
  const input = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - input.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMin < 1) return "adesso";
  if (diffMin < 60) return `${diffMin} min fa`;
  if (diffHours < 24) return `${diffHours} h fa`;
  return `${diffDays} g fa`;
}