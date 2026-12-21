/** "Anna Maria Berg" → "AB": the first letters of the first and last name. */
export const getUserInitials = (name: string): string => {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);
  const firstInitial = nameParts[0]?.charAt(0) ?? '';
  const lastInitial = nameParts.length > 1 ? (nameParts.at(-1)?.charAt(0) ?? '') : '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
};
