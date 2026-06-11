import { describe, expect, it } from "vitest";
import { mds } from "./index.js";

describe("mds", () => {
  it("joins Markdown blocks with blank lines", () => {
    const result = mds("First block", "Second block");
    expect(result).toBe("First block\n\nSecond block");
  });

  it("trims and levels Markdown blocks", () => {
    const result = mds(
      `
        First paragraph line one
        line two
      `,
      "Second block",
    );
    expect(result).toBe("First paragraph line one line two\n\nSecond block");
  });

  it("preserves Markdown structural line breaks", () => {
    const result = mds("- Hello\n- World", "Second block");
    expect(result).toBe("- Hello\n- World\n\nSecond block");
  });

  it("filters out falsy values", () => {
    const result = mds(
      `
        First paragraph line one
        line two
      `,
      "",
      null,
      undefined,
      "Second block",
    );
    expect(result).toBe("First paragraph line one line two\n\nSecond block");
  });

  it("trims empty blocks", () => {
    const result = mds(
      `
        First paragraph line one
        line two
      `,
      "   ",
      "Second block",
    );
    expect(result).toBe("First paragraph line one line two\n\nSecond block");
  });

  it("rejects non-string non-falsy values", () => {
    // @ts-expect-error -- Type test
    mds({});
    // @ts-expect-error -- Type test
    mds([]);
  });

  it("accepts but filters out non-string non-falsy values", () => {
    const result = mds(
      `
        First paragraph line one
        line two
      `,
      1,
      2n,
      "Second block",
    );
    expect(result).toBe("First paragraph line one line two\n\nSecond block");
  });
});
