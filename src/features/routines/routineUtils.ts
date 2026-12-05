export function formatDisplayTime(timeValue: string | null): string | null {
  if (!timeValue) {
    return null;
  }
  const parts = timeValue.split(':');
  if (parts.length < 2) {
    return null;
  }
  return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}`;
}
