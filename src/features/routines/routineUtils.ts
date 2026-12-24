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

const TASK_TIME_REGEX = /\b([01]?[0-9]|2[0-3])[:.]([0-5][0-9])\b/;

export function parseTasks(input: string): Array<{
  title: string;
  time: string | null;
}> {
  return input
    .split('\n')
    .map((line) => line.replace(/^\s*(?:•|- )/, '').trim())
    .filter(Boolean)
    .map((line) => {
      const match = TASK_TIME_REGEX.exec(line);
      if (!match || match.index === undefined) {
        return { title: line, time: null };
      }

      const time = `${match[1].padStart(2, '0')}:${match[2]}`;
      const title = `${line.slice(0, match.index)}${line.slice(
        match.index + match[0].length,
      )}`
        .replace(/\s{2,}/g, ' ')
        .trim();

      return { title, time };
    })
    .filter((task) => task.title.length > 0);
}
