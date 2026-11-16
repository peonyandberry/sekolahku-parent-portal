import { describe, expect, it } from "vitest";

import { calendarEntries, faqs } from "@/data/demo";
import { entriesOn, gradeFor, searchFaqs } from "@/lib/school";

describe("gradeFor", () => {
  it("uses primary-school bands A 80+, B 65+, C 50+, D 40+, else E", () => {
    expect(gradeFor(80)).toBe("A");
    expect(gradeFor(79)).toBe("B");
    expect(gradeFor(65)).toBe("B");
    expect(gradeFor(64)).toBe("C");
    expect(gradeFor(50)).toBe("C");
    expect(gradeFor(40)).toBe("D");
    expect(gradeFor(39)).toBe("E");
  });
});

describe("searchFaqs", () => {
  it("finds questions by a keyword regardless of case", () => {
    const ids = searchFaqs(faqs, "JUMAAT").map((f) => f.id);
    expect(ids).toContain("f9");
  });

  it("returns nothing for an unrelated word", () => {
    expect(searchFaqs(faqs, "zzzz")).toHaveLength(0);
  });
});

describe("entriesOn", () => {
  it("includes every day of a multi-day exam range", () => {
    expect(entriesOn(calendarEntries, "2026-11-25").map((e) => e.id)).toContain("uasa");
    expect(entriesOn(calendarEntries, "2026-11-30").map((e) => e.id)).not.toContain("uasa");
  });
});
