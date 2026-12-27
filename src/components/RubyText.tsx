import React from 'react';

interface RubyTextProps {
  html: string;
  className?: string;
  /** Override global furigana setting when explicitly true or false */
  forceFurigana?: boolean;
  as?: 'span' | 'div' | 'p';
}

export const RubyText: React.FC<RubyTextProps> = ({
  html,
  className = '',
  forceFurigana,
  as = 'span',
}) => {
  const overrideClass =
    forceFurigana === true
      ? 'force-show-furigana'
      : forceFurigana === false
        ? 'force-hide-furigana'
        : '';

  const Tag = as;
  return (
    <Tag
      className={`font-jp ${overrideClass} ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
