import { lit } from "../lit/index.js";
import { renderTemplateLiteral, splitLines } from "../utils/index.js";

/**
 * Trims and levels indentation of Markdown, while joining wrapped prose lines
 * and preserving structural Markdown line breaks.
 *
 * @param input - Markdown string to trim, level, and join.
 * @returns Trimmed and leveled Markdown string.
 */
export function md(input: string): string;

/**
 * Trims and levels indentation of Markdown, while joining wrapped prose lines
 * and preserving structural Markdown line breaks.
 *
 * @param input - Markdown template string to trim, level, and join.
 * @param values - Values to interpolate into the template string.
 * @returns Trimmed and leveled Markdown string.
 */
export function md(input: TemplateStringsArray, ...values: unknown[]): string;

export function md(
  input: string | TemplateStringsArray,
  ...values: unknown[]
): string {
  const leveled = lit(renderTemplateLiteral(input, values));
  if (leveled === "") return "";

  const lines = splitLines(leveled);
  const result: string[] = [];
  let paragraph: string[] = [];
  let fence: string | undefined;
  let blank = false;

  const pushParagraph = () => {
    if (!paragraph.length) return;
    result.push(paragraph.join(" "));
    paragraph = [];
    blank = false;
  };

  const pushBlank = () => {
    pushParagraph();
    if (result.length && !blank) {
      result.push("");
      blank = true;
    }
  };

  const pushLine = (line: string) => {
    result.push(line);
    blank = false;
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (fence) {
      pushLine(line);
      const close = trimmed.match(/^(?:`+|~+)/)?.[0];
      if (close?.startsWith(fence) && close.length >= fence.length)
        fence = undefined;
      continue;
    }

    const open = trimmed.match(/^(`{3,}|~{3,})/)?.[0];

    if (open) {
      pushParagraph();
      pushLine(line);
      fence = open;
    } else if (trimmed === "") {
      pushBlank();
    } else if (isSetext(trimmed)) {
      pushParagraph();
      pushLine(trimmed);
    } else if (isBlock(line, trimmed)) {
      pushParagraph();
      pushLine(line);
    } else if (/ {2}$|\\$/.test(line)) {
      paragraph.push(line.trimStart());
      pushParagraph();
    } else {
      paragraph.push(trimmed);
      blank = false;
    }
  }

  pushParagraph();

  while (result.at(-1) === "") result.pop();

  return result.join("\n");
}

function isBlock(line: string, trimmed: string): boolean {
  return (
    /^#{1,6}(?:\s|$)/.test(trimmed) ||
    isRule(trimmed) ||
    /^(?:[-+*]|\d{1,9}[.)])\s+/.test(trimmed) ||
    trimmed.startsWith("> ") ||
    /^\[[^\]]+\]:\s*\S/.test(trimmed) ||
    /^\s/.test(line)
  );
}

function isSetext(line: string): boolean {
  return /^=+\s*$/.test(line) || /^-+\s*$/.test(line);
}

function isRule(line: string): boolean {
  return (
    /^(?:\*\s*){3,}$/.test(line) ||
    /^(?:-\s*){3,}$/.test(line) ||
    /^(?:_\s*){3,}$/.test(line)
  );
}
