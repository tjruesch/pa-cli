#!/usr/bin/env bun
import React from 'react';
import { render, Box, Text } from 'ink';
import { runTasksCommand } from './commands/tasks.tsx';
import { runEmailsCommand } from './commands/emails.tsx';
import { runCalendarCommand } from './commands/calendar.tsx';
import { runNotesCommand } from './commands/notes.tsx';

function showHelp() {
  render(
    <Box flexDirection="column" paddingY={1}>
      <Text bold color="cyan">PA - Personal Assistant CLI</Text>
      <Text dimColor>Manage your tasks, emails, calendar, and notes from the terminal.</Text>

      <Box marginTop={1} flexDirection="column">
        <Text bold color="yellow">Commands:</Text>
        <Box marginLeft={2} flexDirection="column">
          <Text>  <Text color="green">tasks</Text>     - Manage your tasks</Text>
          <Text>  <Text color="green">emails</Text>    - Manage your emails</Text>
          <Text>  <Text color="green">calendar</Text>  - Manage your calendar</Text>
          <Text>  <Text color="green">notes</Text>     - Manage your notes</Text>
        </Box>
      </Box>

      <Box marginTop={1} flexDirection="column">
        <Text bold color="yellow">Examples:</Text>
        <Box marginLeft={2} flexDirection="column">
          <Text dimColor>  pa tasks                    - List all tasks</Text>
          <Text dimColor>  pa tasks create "Go to gym" - Create a task</Text>
          <Text dimColor>  pa tasks create             - Create task interactively</Text>
          <Text dimColor>  pa emails                   - List all emails</Text>
          <Text dimColor>  pa calendar                 - Show upcoming events</Text>
          <Text dimColor>  pa notes                    - List all notes</Text>
        </Box>
      </Box>

      <Box marginTop={1}>
        <Text dimColor>Run "pa [command] help" for command-specific help.</Text>
      </Box>
    </Box>
  );
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const commandArgs = args.slice(1);

  if (!command || command === 'help' || command === '--help' || command === '-h') {
    showHelp();
    return;
  }

  switch (command) {
    case 'tasks':
    case 'task':
      runTasksCommand(commandArgs);
      break;

    case 'emails':
    case 'email':
    case 'mail':
      runEmailsCommand(commandArgs);
      break;

    case 'calendar':
    case 'cal':
      runCalendarCommand(commandArgs);
      break;

    case 'notes':
    case 'note':
      runNotesCommand(commandArgs);
      break;

    default:
      render(
        <Box flexDirection="column" paddingY={1}>
          <Text color="red">Unknown command: {command}</Text>
          <Text dimColor>Run "pa help" to see available commands.</Text>
        </Box>
      );
  }
}

main();
