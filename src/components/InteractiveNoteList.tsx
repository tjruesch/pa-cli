import React, { useState, useCallback } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import { Markdown } from './Markdown.tsx';
import { NoteEditor } from './NoteEditor.tsx';
import { noteStore } from '../backend/store.ts';
import type { Note } from '../types/index.ts';

interface InteractiveNoteListProps {
  initialNotes: Note[];
  title?: string;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

type View = 'list' | 'detail' | 'edit';

export function InteractiveNoteList({ initialNotes, title = 'Notes' }: InteractiveNoteListProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [view, setView] = useState<View>('list');
  const { exit } = useApp();

  const selectedNote = notes[selectedIndex];

  const handleContentChange = useCallback((newContent: string) => {
    if (!selectedNote) return;
    const updated = noteStore.update(selectedNote.id, { content: newContent });
    if (updated) {
      setNotes(noteStore.getAll());
    }
  }, [selectedNote]);

  const handleEditorExit = useCallback(() => {
    setView('detail');
  }, []);

  useInput((input, key) => {
    // Don't handle input when in edit mode - NoteEditor handles it
    if (view === 'edit') return;

    if (view === 'detail') {
      if (input === 'e') {
        setView('edit');
      } else if (key.escape || input === 'q' || key.backspace) {
        setView('list');
      }
      return;
    }

    // List view controls
    if (notes.length === 0) {
      if (input === 'q' || key.escape) {
        exit();
      }
      return;
    }

    if (key.upArrow || input === 'k') {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : notes.length - 1));
    } else if (key.downArrow || input === 'j') {
      setSelectedIndex(prev => (prev < notes.length - 1 ? prev + 1 : 0));
    } else if (key.return) {
      setView('detail');
    } else if (input === 'q' || key.escape) {
      exit();
    }
  });

  if (view === 'edit' && selectedNote) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">{selectedNote.title}</Text>
          {selectedNote.tags.length > 0 && (
            <Text color="magenta"> [{selectedNote.tags.join(', ')}]</Text>
          )}
        </Box>
        <NoteEditor
          initialContent={selectedNote.content}
          onChange={handleContentChange}
          onExit={handleEditorExit}
        />
      </Box>
    );
  }

  if (view === 'detail' && selectedNote) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
          <Text bold color="cyan">{selectedNote.title}</Text>
          {selectedNote.tags.length > 0 && (
            <Box marginTop={1}>
              <Text color="magenta">[{selectedNote.tags.join(', ')}]</Text>
            </Box>
          )}
          <Box marginTop={1}>
            <Markdown>{selectedNote.content}</Markdown>
          </Box>
          <Box marginTop={1}>
            <Text dimColor>Updated: {selectedNote.updatedAt.toLocaleString()}</Text>
          </Box>
        </Box>
        <Box marginTop={1} gap={2}>
          <Text dimColor>e to edit</Text>
          <Text dimColor>backspace/q to go back</Text>
        </Box>
      </Box>
    );
  }

  if (notes.length === 0) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">{title}</Text>
        </Box>
        <Text dimColor>No notes found.</Text>
        <Box marginTop={1}>
          <Text dimColor>Press q to exit</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">{title} ({notes.length})</Text>
      </Box>
      {notes.map((note, index) => {
        const isSelected = index === selectedIndex;
        return (
          <Box key={note.id} flexDirection="column" marginBottom={1}>
            <Box gap={1}>
              <Text color={isSelected ? 'cyan' : undefined}>{isSelected ? '>' : ' '}</Text>
              <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
              <Text bold inverse={isSelected}>{note.title}</Text>
              <Text dimColor>({formatDate(note.updatedAt)})</Text>
            </Box>
            <Box marginLeft={5}>
              {note.tags.length > 0 && (
                <Text color="magenta">[{note.tags.join(', ')}]</Text>
              )}
            </Box>
          </Box>
        );
      })}
      <Box marginTop={1} gap={2}>
        <Text dimColor>j/k to navigate</Text>
        <Text dimColor>enter to view</Text>
        <Text dimColor>q to exit</Text>
      </Box>
    </Box>
  );
}
