import { md } from "../md/index.js";

/**
 * {@link mds} types namespace.
 */
export namespace mds {
  /**
   * The {@link mds} input type.
   */
  export type Input = string | number | bigint | false | null | undefined;
}

/**
 * Normalizes and joins multiple Markdown strings as blocks, filtering out
 * non-string and falsy values.
 *
 * When normalizing it uses {@link md} to trim, level indentation, and preserve
 * Markdown structural line breaks.
 *
 * @param inputs - Values to normalize and join as Markdown blocks.
 * @returns Trimmed and leveled Markdown string.
 */
export function mds(...inputs: mds.Input[]): string {
  const blocks: string[] = [];
  for (const input of inputs) {
    if (typeof input !== "string") continue;
    const normalized = md(input);
    if (!normalized) continue;
    blocks.push(normalized);
  }
  return blocks.join("\n\n");
}
