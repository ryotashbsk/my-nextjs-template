import DOMPurify from 'isomorphic-dompurify';

type Config = Parameters<typeof DOMPurify.sanitize>[1];

const DEFAULT_ALLOWED_TAGS = [
  'a',
  'abbr',
  'b',
  'blockquote',
  'br',
  'caption',
  'code',
  'dd',
  'del',
  'div',
  'dl',
  'dt',
  'em',
  'figcaption',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'i',
  'img',
  'ins',
  'li',
  'mark',
  'ol',
  'p',
  'pre',
  's',
  'small',
  'span',
  'strong',
  'sub',
  'sup',
  'table',
  'tbody',
  'td',
  'tfoot',
  'th',
  'thead',
  'tr',
  'u',
  'ul',
  'video',
  'source'
] as const;

const DEFAULT_ALLOWED_ATTR = [
  'href',
  'target',
  'rel',
  'title',
  'alt',
  'src',
  'srcset',
  'width',
  'height',
  'colspan',
  'rowspan',
  'class',
  'id',
  'style',
  'aria-label',
  'aria-hidden',
  'aria-describedby',
  'aria-labelledby',
  'role'
] as const;

export const sanitizeHtml = (value?: string | null, config?: Config) => {
  if (!value) {
    return '';
  }

  return DOMPurify.sanitize(value, {
    ALLOW_DATA_ATTR: true,
    ...config,
    ALLOWED_TAGS: config?.ALLOWED_TAGS ?? [...DEFAULT_ALLOWED_TAGS],
    ALLOWED_ATTR: config?.ALLOWED_ATTR ?? [...DEFAULT_ALLOWED_ATTR]
  });
};
