import React from 'react';
import { render, Box, Text } from 'ink';
import { Markdown } from '../components/Markdown.tsx';
import { InteractiveNoteList } from '../components/InteractiveNoteList.tsx';
import { noteStore } from '../backend/store.ts';

export function runNotesCommand(args: string[]) {
  const subcommand = args[0];

  if (!subcommand) {
    // Interactive notes list
    const notes = noteStore.getAll();
    render(<InteractiveNoteList initialNotes={notes} />);
    return;
  }

  if (subcommand === 'view') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide a note number</Text>
        </Box>
      );
      return;
    }

    const index = parseInt(id, 10);
    const notes = noteStore.getAll();

    if (!isNaN(index) && index > 0 && index <= notes.length) {
      const note = notes[index - 1]!;

      render(
        <Box flexDirection="column" paddingY={1}>
          <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
            <Text bold color="cyan">{note.title}</Text>
            {note.tags.length > 0 && (
              <Box marginTop={1}>
                <Text color="magenta">[{note.tags.join(', ')}]</Text>
              </Box>
            )}
            <Box marginTop={1}>
              <Markdown>{note.content}</Markdown>
            </Box>
            <Box marginTop={1}>
              <Text dimColor>Updated: {note.updatedAt.toLocaleString()}</Text>
            </Box>
          </Box>
        </Box>
      );
      return;
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Note not found</Text>
      </Box>
    );
    return;
  }

  if (subcommand === 'create') {
    const title = args.slice(1).join(' ').trim();

    if (!title) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide a note title: pa notes create "My Note"</Text>
        </Box>
      );
      return;
    }

    const note = noteStore.create({
      title,
      content: '',
      tags: [],
    });

    render(
      <Box flexDirection="column" paddingY={1}>
        <Text color="green" bold>Note created!</Text>
        <Box marginTop={1} gap={1}>
          <Text dimColor>Title:</Text>
          <Text>{note.title}</Text>
        </Box>
        <Box gap={1}>
          <Text dimColor>ID:</Text>
          <Text>{note.id}</Text>
        </Box>
      </Box>
    );
    return;
  }

  if (subcommand === 'tag') {
    const tag = args[1];
    if (!tag) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide a tag: pa notes tag work</Text>
        </Box>
      );
      return;
    }

    const notes = noteStore.getByTag(tag);
    render(<InteractiveNoteList initialNotes={notes} title={`Notes tagged "${tag}"`} />);
    return;
  }

  if (subcommand === 'delete') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide a note number</Text>
        </Box>
      );
      return;
    }

    const index = parseInt(id, 10);
    const notes = noteStore.getAll();

    if (!isNaN(index) && index > 0 && index <= notes.length) {
      const note = notes[index - 1]!;
      const deleted = noteStore.delete(note.id);
      if (deleted) {
        render(
          <Box paddingY={1}>
            <Text color="yellow">Deleted note: "{note.title}"</Text>
          </Box>
        );
        return;
      }
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Note not found</Text>
      </Box>
    );
    return;
  }

  // Unknown subcommand - show help
  render(
    <Box flexDirection="column" paddingY={1}>
      <Text color="cyan" bold>Notes Commands:</Text>
      <Box marginTop={1} flexDirection="column">
        <Text>  pa notes              - List all notes</Text>
        <Text>  pa notes view [n]     - View a note</Text>
        <Text>  pa notes create "..." - Create a new note</Text>
        <Text>  pa notes tag [tag]    - List notes by tag</Text>
        <Text>  pa notes delete [n]   - Delete a note</Text>
      </Box>
    </Box>
  );
}
