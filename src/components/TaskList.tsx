import React from 'react';
import { Box, Text } from 'ink';
import type { Task } from '../types/index.ts';

interface TaskListProps {
  tasks: Task[];
}

function formatDate(date: Date | undefined): string {
  if (!date) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function getPriorityColor(priority: Task['priority']): string {
  switch (priority) {
    case 'high': return 'red';
    case 'medium': return 'yellow';
    case 'low': return 'green';
  }
}

function getPriorityLabel(priority: Task['priority']): string {
  switch (priority) {
    case 'high': return '!!!';
    case 'medium': return '!! ';
    case 'low': return '!  ';
  }
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <Box paddingY={1}>
        <Text dimColor>No tasks found.</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">Tasks ({tasks.length})</Text>
      </Box>
      {tasks.map((task, index) => (
        <Box key={task.id} gap={1}>
          <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
          <Text>{task.completed ? '[x]' : '[ ]'}</Text>
          <Text color={getPriorityColor(task.priority)}>{getPriorityLabel(task.priority)}</Text>
          <Text strikethrough={task.completed} dimColor={task.completed}>
            {task.title}
          </Text>
          {task.dueDate && (
            <Text dimColor> (due: {formatDate(task.dueDate)})</Text>
          )}
        </Box>
      ))}
    </Box>
  );
}
