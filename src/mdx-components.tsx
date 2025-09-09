import * as TabsComponents from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { Code } from "lucide-react";
import { CodeBlock } from "./components/lib/codeblock";
import { Pre } from "fumadocs-ui/components/codeblock";
import { TypeTable } from "./components/lib/type-table";

// use this function to get MDX components, you will need it for rendering MDX
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...TabsComponents,
    ...defaultMdxComponents,
    ...components,
    TypeTable: (props) => <TypeTable {...props} />,
    pre: ({ ref: _ref, ...props }) => (
      <CodeBlock {...props} icon={<Code />}>
        <Pre>{props.children}</Pre>
      </CodeBlock>
    ),
  };
}
