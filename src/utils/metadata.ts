import type { Metadata } from 'next';

const sanitize = (raw?: string) => {
  if (!raw) {
    return raw;
  }

  const withoutLineBreaks = raw.replace(/<br\s*\/?>/gi, ' ');
  const withoutTags = withoutLineBreaks.replace(/<[^>]+>/g, ' ');

  return withoutTags.replace(/\s+/g, ' ').trim();
};

export const createMetadata = (title: string, description?: string): Metadata => ({
  title,
  description: sanitize(description)
});
