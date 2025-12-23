import React, { useState, ReactNode } from 'react';
import { Box, Text, useInput, useApp } from 'ink';

export interface InteractiveListProps<T> {
  items: T[];
  title: string;
  renderItem: (item: T, index: number, isSelected: boolean) => ReactNode;
  getKey: (item: T) => string;
  onSelect?: (item: T, index: number) => void;
  onAction?: (item: T, index: number) => void;
  emptyMessage?: string;
  actionHint?: string;
  isActive?: boolean;
}

export function InteractiveList<T>({
  items,
  title,
  renderItem,
  getKey,
  onSelect,
  onAction,
  emptyMessage = 'No items found.',
  actionHint,
  isActive = true,
}: InteractiveListProps<T>) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { exit } = useApp();

  useInput((input, key) => {
    if (!isActive || items.length === 0) return;

    if (key.upArrow || input === 'k') {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : items.length - 1));
    } else if (key.downArrow || input === 'j') {
      setSelectedIndex(prev => (prev < items.length - 1 ? prev + 1 : 0));
    } else if (key.return) {
      onSelect?.(items[selectedIndex]!, selectedIndex);
    } else if (input === ' ') {
      onAction?.(items[selectedIndex]!, selectedIndex);
    } else if (input === 'q' || key.escape) {
      exit();
    }
  }, { isActive });

  if (items.length === 0) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">{title}</Text>
        </Box>
        <Text dimColor>{emptyMessage}</Text>
        <Box marginTop={1}>
          <Text dimColor>Press q to exit</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">{title} ({items.length})</Text>
      </Box>
      {items.map((item, index) => (
        <Box key={getKey(item)}>
          {renderItem(item, index, index === selectedIndex)}
        </Box>
      ))}
      <Box marginTop={1} gap={2}>
        <Text dimColor>j/k or arrows to navigate</Text>
        <Text dimColor>enter to view</Text>
        {actionHint && <Text dimColor>{actionHint}</Text>}
        <Text dimColor>q to exit</Text>
      </Box>
    </Box>
  );
}
