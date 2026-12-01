/**
 * Simple className merger. Prefer this over extra dependencies
 * until a more complex need arises.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
