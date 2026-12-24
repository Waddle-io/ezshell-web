import { describe, expect, it } from "vitest";
import { escapeCsvCell } from "@/lib/csv";

describe("escapeCsvCell", () => {
  it.each(["=1+1", " +SUM(1)", "\t@SUM(1)", "-1+1"])("neutralizes spreadsheet formulas in %j", (value) => {
    expect(escapeCsvCell(value)).toBe(`"'${value}"`);
  });

  it("quotes CSV delimiters without changing ordinary text", () => {
    expect(escapeCsvCell('waitlist, "landing"')).toBe('"waitlist, ""landing"""');
  });
});
