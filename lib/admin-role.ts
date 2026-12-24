export type UserRole = "user" | "admin";

export function resolveConfiguredAdminRole(
  currentRole: UserRole,
  email: string | null,
  emailVerified: boolean,
  adminEmails: readonly string[],
): UserRole {
  if (email && adminEmails.includes(email.toLowerCase())) return emailVerified ? "admin" : "user";
  return currentRole;
}
