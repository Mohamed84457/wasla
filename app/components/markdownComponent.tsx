import ReactMarkdown from "react-markdown";
import { normalizeMarkdown } from "@/app/utils/normalizeMarkdown";

interface MarkdownMessageProps {
  content: string;
}

export default function MarkdownMessage({ content }: MarkdownMessageProps) {
  const markdown = normalizeMarkdown(content);

  return (
    <div
      className="min-w-0 text-sm leading-7 text-gray-700
      [&_p]:mb-3 [&_p:last-child]:mb-0
      [&_strong]:font-semibold [&_strong]:text-gray-900
      [&_em]:italic
      [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6
      [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6
      [&_li]:pl-1
      [&_h1]:mb-3 [&_h1]:text-xl [&_h1]:font-bold
      [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold
      [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold
      [&_blockquote]:my-3 [&_blockquote]:border-l-4
      [&_blockquote]:border-[#0784cc] [&_blockquote]:pl-4
      [&_code]:rounded [&_code]:bg-gray-100
      [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[#0784cc]
      [&_pre]:my-3 [&_pre]:overflow-x-auto
      [&_pre]:rounded-xl [&_pre]:bg-gray-900
      [&_pre]:p-4 [&_pre]:text-white
      [&_a]:text-[#0784cc] [&_a]:underline"
    >
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}
