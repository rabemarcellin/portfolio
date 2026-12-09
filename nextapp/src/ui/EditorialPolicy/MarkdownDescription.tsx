import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

const components: Components = {
  h3: ({ children }) => (
    <h3 className="mt-8 font-mono text-sm text-success first:mt-0">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 leading-relaxed text-muted-foreground first:mt-0">{children}</p>
  ),
  ul: ({ children }) => <ul className="mt-8 flex flex-wrap gap-2">{children}</ul>,
  li: ({ children }) => (
    <li className="font-mono text-sm text-success [&_p]:m-0 [&_p]:font-mono [&_p]:text-success">
      {children}
    </li>
  ),
};

const MarkdownDescription = ({ content }: { content: string }) => {
  return (
    <div className="lg:mt-10">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownDescription;
