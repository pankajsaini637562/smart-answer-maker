/** Presentation-only retirement: stored records and backend permissions stay unchanged. */
export const disabledFeaturePaths = ['/cbt', '/courses', '/materials', '/library', '/instructor', '/admin'] as const;

export function isDisabledFeaturePath(path: string): boolean {
  const pathname = path.split(/[?#]/, 1)[0].toLowerCase();
  return disabledFeaturePaths.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}