# PA CLI - Personal Assistant Command Line Interface

A modern, React-based command-line interface for managing your personal productivity. Built with [Ink](https://github.com/vadimdemedes/ink) and [Bun](https://bun.sh), PA CLI provides a beautiful terminal experience for managing tasks, emails, calendar events, and notes.

## Features

- **Tasks** - Create, list, complete, and delete tasks with priority levels
- **Emails** - View inbox, read messages, and manage starred emails
- **Calendar** - Track upcoming events and appointments
- **Notes** - Organize notes with tags and full-text content

## Installation

### Prerequisites

- [Bun](https://bun.sh) v1.0 or higher

### Setup

```bash
# Clone or navigate to the project
cd pa-cli

# Install dependencies
bun install

# Link globally (optional, for using 'pa' command anywhere)
bun link
```

## Usage

Run commands using either method:

```bash
# Direct execution
bun run src/cli.tsx [command]

# Via npm script
bun run start [command]

# Global command (after bun link)
pa [command]
```

### Tasks

Manage your to-do list with priorities and due dates.

```bash
# List all tasks
pa tasks

# Create a task quickly
pa tasks create "Buy groceries"

# Create a task interactively (with description and priority)
pa tasks create

# Mark task as complete/incomplete (by number)
pa tasks done 1

# Delete a task
pa tasks delete 2
```

**Task Display:**
- `[ ]` / `[x]` - Completion status
- `!!!` - High priority (red)
- `!!` - Medium priority (yellow)
- `!` - Low priority (green)

### Emails

View and manage your inbox.

```bash
# List all emails
pa emails

# Show unread emails only
pa emails unread

# Read an email (by number)
pa emails read 1

# Toggle star on an email
pa emails star 2
```

**Email Display:**
- `*` - Starred email
- `>` - Unread email
- Bold text indicates unread messages

### Calendar

Track your schedule and appointments.

```bash
# Show upcoming events (next 7 days)
pa calendar

# Show all events
pa calendar all

# Show today's events
pa calendar today

# Create a new event
pa calendar create "Team Meeting"

# Delete an event
pa calendar delete 1
```

### Notes

Organize your thoughts with tagged notes.

```bash
# List all notes
pa notes

# View a note's full content
pa notes view 1

# Create a new note
pa notes create "Project Ideas"

# Filter notes by tag
pa notes tag work

# Delete a note
pa notes delete 2
```

## Architecture

### Technology Stack

| Component | Technology |
|-----------|------------|
| Runtime | [Bun](https://bun.sh) |
| UI Framework | [Ink](https://github.com/vadimdemedes/ink) (React for CLI) |
| Language | TypeScript |
| Layout Engine | [Yoga](https://yogalayout.dev/) (Flexbox) |

### Project Structure

```
pa-cli/
├── src/
│   ├── backend/
│   │   └── store.ts          # In-memory data store with CRUD operations
│   ├── commands/
│   │   ├── tasks.tsx         # Task command handlers
│   │   ├── emails.tsx        # Email command handlers
│   │   ├── calendar.tsx      # Calendar command handlers
│   │   └── notes.tsx         # Notes command handlers
│   ├── components/
│   │   ├── TaskList.tsx      # Task list display
│   │   ├── EmailList.tsx     # Email inbox display
│   │   ├── CalendarList.tsx  # Calendar events display
│   │   ├── NoteList.tsx      # Notes list display
│   │   ├── TaskCreate.tsx    # Interactive task creation form
│   │   ├── TextInput.tsx     # Text input component
│   │   └── SelectInput.tsx   # Selection input component
│   ├── types/
│   │   └── index.ts          # TypeScript type definitions
│   └── cli.tsx               # Main entry point and command router
├── package.json
├── tsconfig.json
└── README.md
```

### Data Models

#### Task
```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}
```

#### Email
```typescript
interface Email {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  read: boolean;
  starred: boolean;
  createdAt: Date;
}
```

#### CalendarEvent
```typescript
interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  createdAt: Date;
}
```

#### Note
```typescript
interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Component Design

PA CLI uses Ink's React-based rendering system, which provides:

- **Flexbox Layout** - CSS-like layout using Yoga engine
- **Styled Text** - Colors, bold, italic, underline, strikethrough
- **Box Model** - Padding, margins, borders
- **Interactive Input** - Keyboard handling via `useInput` hook

Example component structure:
```tsx
import { Box, Text } from 'ink';

function TaskItem({ task }: { task: Task }) {
  return (
    <Box gap={1}>
      <Text>{task.completed ? '[x]' : '[ ]'}</Text>
      <Text color={getPriorityColor(task.priority)}>
        {task.title}
      </Text>
    </Box>
  );
}
```

### Backend Store

The application uses an in-memory store pattern with the following operations:

| Store | Operations |
|-------|------------|
| `taskStore` | `getAll`, `getById`, `create`, `update`, `delete`, `toggleComplete` |
| `emailStore` | `getAll`, `getById`, `getUnread`, `create`, `markAsRead`, `toggleStar`, `delete` |
| `calendarStore` | `getAll`, `getById`, `getUpcoming`, `create`, `update`, `delete` |
| `noteStore` | `getAll`, `getById`, `getByTag`, `create`, `update`, `delete` |

> **Note:** Data is stored in memory and will reset when the application restarts. For persistence, the store can be extended to use `bun:sqlite` or file-based storage.

## Development

### Running in Development Mode

```bash
# Watch mode with hot reload
bun --watch run src/cli.tsx
```

### Adding New Commands

1. Create a new command file in `src/commands/`:
```tsx
// src/commands/mycommand.tsx
import { render, Box, Text } from 'ink';

export function runMyCommand(args: string[]) {
  render(
    <Box>
      <Text>My custom command output</Text>
    </Box>
  );
}
```

2. Register in `src/cli.tsx`:
```tsx
import { runMyCommand } from './commands/mycommand.tsx';

// In the switch statement:
case 'mycommand':
  runMyCommand(commandArgs);
  break;
```

### Adding New Components

Components follow standard React patterns with Ink primitives:

```tsx
import React from 'react';
import { Box, Text } from 'ink';

interface MyComponentProps {
  title: string;
  items: string[];
}

export function MyComponent({ title, items }: MyComponentProps) {
  return (
    <Box flexDirection="column" padding={1}>
      <Text bold color="cyan">{title}</Text>
      {items.map((item, i) => (
        <Text key={i}>- {item}</Text>
      ))}
    </Box>
  );
}
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Confirm/Submit |
| `<-` `->` | Navigate options (in select inputs) |
| `Backspace` | Delete character (in text inputs) |
| `Ctrl+C` | Exit application |

## Extending the Application

### Adding Persistence

Replace the in-memory store with SQLite:

```typescript
import { Database } from 'bun:sqlite';

const db = new Database('pa.db');

// Initialize tables
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    priority TEXT DEFAULT 'medium',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);
```

### Adding External API Integration

Connect to real email/calendar services:

```typescript
// Example: Fetch from an API
async function fetchEmails(): Promise<Email[]> {
  const response = await fetch('https://api.example.com/emails', {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` }
  });
  return response.json();
}
```

## License

MIT

## Acknowledgments

- [Ink](https://github.com/vadimdemedes/ink) - React for CLI applications
- [Bun](https://bun.sh) - Fast JavaScript runtime and toolkit
- [Yoga](https://yogalayout.dev/) - Cross-platform Flexbox layout engine
