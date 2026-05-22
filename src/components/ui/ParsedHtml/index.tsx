import parse, { type HTMLReactParserOptions } from 'html-react-parser';
import { memo, useMemo } from 'react';

type Props = {
  html: string;
  options?: HTMLReactParserOptions;
};

const ParsedHtmlComponent = ({ html, options }: Props) => {
  const parsedNode = useMemo(() => parse(html, options), [html, options]);
  return <>{parsedNode}</>;
};

export const ParsedHtml = memo(ParsedHtmlComponent);
