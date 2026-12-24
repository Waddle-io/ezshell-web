import { describe, expect, it } from "vitest";
import { resolveConfiguredAdminRole } from "@/lib/admin-role";

const adminEmails = ["boss@example.com"];

describe("resolveConfiguredAdminRole", () => {
  it("does not grant or retain configured admin access for an unverified email", () => {
    expect(resolveConfiguredAdminRole("user", "boss@example.com", false, adminEmails)).toBe("user");
    expect(resolveConfiguredAdminRole("admin", "boss@example.com", false, adminEmails)).toBe("user");
  });

  it("grants admin access only for a verified configured email", () => {
    expect(resolveConfiguredAdminRole("user", "BOSS@example.com", true, adminEmails)).toBe("admin");
  });

  it("leaves roles alone when the email is not configured for admin", () => {
    expect(resolveConfiguredAdminRole("user", "person@example.com", true, adminEmails)).toBe("user");
    expect(resolveConfiguredAdminRole("admin", "person@example.com", false, adminEmails)).toBe("admin");
  });
});
