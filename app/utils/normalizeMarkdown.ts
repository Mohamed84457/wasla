
export function normalizeMarkdown(content: string): string {
  if (!content) return "";

  return content
    // Convert escaped Markdown characters
    .replace(/\\([*_])/g, "$1")

    // Convert literal escaped newlines into actual newlines
    .replace(/\\n/g, "\n")

    // Normalize Windows line endings
    .replace(/\r\n/g, "\n")

    .trim();
}
