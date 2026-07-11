import ReactMarkdown from 'react-markdown';

type MarkdownRendererProps = {
  content: string;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="space-y-6 text-foreground/80 leading-relaxed font-sans
      [&_h1]:text-3xl [&_h1]:font-extrabold [&_h1]:text-foreground [&_h1]:tracking-tight [&_h1]:mt-8 [&_h1]:mb-4
      [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:tracking-tight [&_h2]:mt-6 [&_h2]:mb-3
      [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-4 [&_h3]:mb-2
      [&_p]:text-sm sm:text-base [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4
      [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:mb-4 [&_ul]:text-muted-foreground [&_ul]:text-sm sm:text-base
      [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ol]:mb-4 [&_ol]:text-muted-foreground [&_ol]:text-sm sm:text-base
      [&_li]:leading-relaxed
      [&_strong]:font-semibold [&_strong]:text-foreground
      [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-6 [&_blockquote]:text-foreground/90 [&_blockquote]:bg-primary/5 [&_blockquote]:py-3 [&_blockquote]:pr-4 [&_blockquote]:rounded-r-xl
    ">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
