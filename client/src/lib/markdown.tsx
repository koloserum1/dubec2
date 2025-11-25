/**
 * Simple markdown parser for chat messages
 * Supports: bold (**text**), lists (* item), paragraphs
 */

import React from "react";

interface MarkdownProps {
  content: string;
  className?: string;
}

export function Markdown({ content, className = "" }: MarkdownProps) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inList = false;
  let listItems: React.ReactNode[] = [];

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${elements.length}`} className="list-disc list-inside space-y-1.5 mb-3 ml-2">
          {listItems}
        </ul>
      );
      listItems = [];
      inList = false;
    }
  };

  const parseInline = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;
    
    // Match **bold** text
    const boldRegex = /\*\*(.+?)\*\*/g;
    let match;
    let lastIndex = 0;

    while ((match = boldRegex.exec(text)) !== null) {
      // Add text before bold
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      
      // Add bold text
      parts.push(
        <strong key={`bold-${currentIndex}`} className="font-semibold text-[#230307]">
          {match[1]}
        </strong>
      );
      
      lastIndex = match.index + match[0].length;
      currentIndex++;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : [text];
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Empty line - flush list and add paragraph break
    if (trimmed === '') {
      flushList();
      if (elements.length > 0 && elements[elements.length - 1] !== null) {
        elements.push(null); // Paragraph break
      }
      return;
    }

    // List item (starts with * or -)
    if (trimmed.match(/^[\*\-\•]\s+/)) {
      if (!inList) {
        flushList();
        inList = true;
      }
      
      const itemText = trimmed.replace(/^[\*\-\•]\s+/, '');
      listItems.push(
        <li key={`item-${listItems.length}`} className="text-[#1a1a1a] leading-relaxed">
          {parseInline(itemText)}
        </li>
      );
      return;
    }

    // Regular paragraph
    flushList();

    // Heading (starts with #)
    if (trimmed.startsWith('#')) {
      const level = trimmed.match(/^#+/)?.[0].length || 1;
      const headingText = trimmed.replace(/^#+\s+/, '');
      const HeadingTag = `h${Math.min(level, 6)}` as keyof JSX.IntrinsicElements;
      elements.push(
        <HeadingTag
          key={`heading-${index}`}
          className={`font-bold text-[#230307] mb-2 mt-4 first:mt-0 ${
            level === 1 ? 'text-lg' : level === 2 ? 'text-base' : 'text-sm'
          }`}
        >
          {parseInline(headingText)}
        </HeadingTag>
      );
      return;
    }

    // Regular paragraph
    const parsed = parseInline(trimmed);
    elements.push(
      <p key={`para-${index}`} className="mb-2 last:mb-0 leading-relaxed text-[#1a1a1a]">
        {parsed}
      </p>
    );
  });

  // Flush any remaining list
  flushList();

  // Filter out null elements (paragraph breaks)
  const filteredElements = elements.filter((el, i) => {
    if (el === null) {
      // Only keep one null between non-null elements
      return i === 0 || elements[i - 1] !== null;
    }
    return true;
  }).map((el, i) => {
    if (el === null) {
      return <div key={`break-${i}`} className="h-2" />;
    }
    return el;
  });

  return (
    <div className={className}>
      {filteredElements}
    </div>
  );
}

