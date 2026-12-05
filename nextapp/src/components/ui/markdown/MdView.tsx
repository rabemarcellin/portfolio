"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

type Props = {
  content: string;
};

export default function MdView({ content }: Props) {
  return (
    <div className="prose prose-slate max-w-none">
      <ReactMarkdown 
      remarkPlugins={[remarkGfm]}
      components={{
        code({ children, className, node, ref, ...props }) {
          const match = /language-(\w+)/.exec(className || "")
          return match ? (
            <SyntaxHighlighter
              language={match[1]}
              style={oneDark as any}
              PreTag="div"
              showLineNumbers
              customStyle={{ background: "transparent", margin: 0, width: "100%", padding: "1rem 0" }}
              codeTagProps={{ style: { background: "transparent" } }}
              lineNumberStyle={{ opacity: 0.4, minWidth: "2.5rem", paddingRight: "1rem" }}
              {...props}
            >
              {String(children).replace(/\n$/, "")}
            </SyntaxHighlighter>
          ) : (
            <code {...props} ref={ref} className={className}>
              {children}
            </code>
          )
        }
      }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}