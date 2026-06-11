import { describe, expect, it } from "vitest";
import { md } from "./index.js";

describe("md", () => {
  it("joins wrapped prose lines", () => {
    expect(md`
      One must still have chaos in oneself to be able to give birth to a dancing
      star, and I say unto you that you still have chaos in you.
    `).toBe(
      "One must still have chaos in oneself to be able to give birth to a dancing star, and I say unto you that you still have chaos in you.",
    );
  });

  it("keeps paragraph breaks", () => {
    expect(md`
      First paragraph line one
      line two

      Second paragraph
      line two
    `).toBe("First paragraph line one line two\n\nSecond paragraph line two");
  });

  it("preserves unordered list item lines", () => {
    expect(md`
      - Hello
      - World
    `).toBe("- Hello\n- World");
  });

  it("preserves indented continuation lines", () => {
    expect(md("- Hello\n  continued\n- World")).toBe(
      "- Hello\n  continued\n- World",
    );
  });

  it("preserves ordered list item lines", () => {
    expect(md("1. Hello\n2) World")).toBe("1. Hello\n2) World");
  });

  it("preserves atx heading line breaks", () => {
    expect(md("# Hello\nWorld")).toBe("# Hello\nWorld");
  });

  it("preserves setext heading line breaks", () => {
    expect(md("Hello\nWorld\n---")).toBe("Hello World\n---");
  });

  it("preserves thematic breaks", () => {
    expect(md("Hello\n***\nWorld")).toBe("Hello\n***\nWorld");
  });

  it("preserves blockquote line breaks", () => {
    expect(md`
      > Hello
      > World
    `).toBe("> Hello\n> World");
  });

  it("preserves fenced code block line breaks", () => {
    expect(md`
      \`\`\`ts
      const hello = "world";
      const answer = 42;
      \`\`\`
    `).toBe('```ts\nconst hello = "world";\nconst answer = 42;\n```');
  });

  it("preserves indented code block line breaks", () => {
    expect(md`
      const hello = "world";
      const answer = 42;
    `).toBe('const hello = "world"; const answer = 42;');

    expect(
      md('Example:\n\n    const hello = "world";\n    const answer = 42;'),
    ).toBe('Example:\n\n    const hello = "world";\n    const answer = 42;');
  });

  it("preserves link reference definition line breaks", () => {
    expect(md("[ref]: https://example.com\nText")).toBe(
      "[ref]: https://example.com\nText",
    );
  });

  it("preserves hard break line breaks", () => {
    expect(md("Hello  \nWorld")).toBe("Hello  \nWorld");
    expect(md("Hello\\\nWorld")).toBe("Hello\\\nWorld");
  });

  it("supports interpolation", () => {
    const value = 42;
    expect(md`
      - Value:
      - ${value}
    `).toBe("- Value:\n- 42");
  });
});
