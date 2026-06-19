// Minimal className joiner. Filters falsy values and joins with spaces.
// Avoids clsx/tailwind-merge deps; sufficient for conditional class logic here.
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
