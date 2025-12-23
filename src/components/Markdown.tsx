import React from 'react';
import { Text } from 'ink';
import { Marked } from 'marked';
import { markedTerminal } from 'marked-terminal';

interface MarkdownProps {
  children: string;
}

const marked = new Marked(markedTerminal());

export function Markdown({ children }: MarkdownProps) {
  const rendered = marked.parse(children);
  // marked.parse returns string | Promise<string>, but with sync renderer it's always string
  const text = typeof rendered === 'string' ? rendered.trim() : '';
  return <Text>{text}</Text>;
}
