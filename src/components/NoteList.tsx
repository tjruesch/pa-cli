import React from 'react';
import { Box, Text } from 'ink';
import type { Note } from '../types/index.ts';

interface NoteListProps {
  notes: Note[];
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function NoteList({ notes }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <Box paddingY={1}>
        <Text dimColor>No notes found.</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">Notes ({notes.length})</Text>
      </Box>
      {notes.map((note, index) => (
        <Box key={note.id} flexDirection="column" marginBottom={1}>
          <Box gap={1}>
            <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
            <Text bold>{note.title}</Text>
            <Text dimColor>({formatDate(note.updatedAt)})</Text>
          </Box>
          <Box marginLeft={4}>
            {note.tags.length > 0 && (
              <Text color="magenta">[{note.tags.join(', ')}]</Text>
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
