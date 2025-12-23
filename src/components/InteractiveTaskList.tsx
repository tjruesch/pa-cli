import React, { useState } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import { Markdown } from './Markdown.tsx';
import type { Task } from '../types/index.ts';
import { taskStore } from '../backend/store.ts';

interface InteractiveTaskListProps {
  initialTasks: Task[];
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

type View = 'list' | 'detail';

export function InteractiveTaskList({ initialTasks }: InteractiveTaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [view, setView] = useState<View>('list');
  const { exit } = useApp();

  const selectedTask = tasks[selectedIndex];

  useInput((input, key) => {
    if (view === 'detail') {
      if (key.escape || input === 'q' || key.backspace) {
        setView('list');
      } else if (input === ' ' && selectedTask) {
        taskStore.toggleComplete(selectedTask.id);
        setTasks(taskStore.getAll());
      }
      return;
    }

    // List view controls
    if (tasks.length === 0) {
      if (input === 'q' || key.escape) {
        exit();
      }
      return;
    }

    if (key.upArrow || input === 'k') {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : tasks.length - 1));
    } else if (key.downArrow || input === 'j') {
      setSelectedIndex(prev => (prev < tasks.length - 1 ? prev + 1 : 0));
    } else if (key.return) {
      setView('detail');
    } else if (input === ' ' && selectedTask) {
      taskStore.toggleComplete(selectedTask.id);
      setTasks(taskStore.getAll());
    } else if (input === 'q' || key.escape) {
      exit();
    }
  });

  if (view === 'detail' && selectedTask) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
          <Box gap={1}>
            <Text>{selectedTask.completed ? '[x]' : '[ ]'}</Text>
            <Text bold color="cyan">{selectedTask.title}</Text>
          </Box>
          <Box marginTop={1} gap={1}>
            <Text bold>Priority:</Text>
            <Text color={getPriorityColor(selectedTask.priority)}>
              {selectedTask.priority}
            </Text>
          </Box>
          {selectedTask.dueDate && (
            <Box gap={1}>
              <Text bold>Due:</Text>
              <Text>{selectedTask.dueDate.toLocaleDateString()}</Text>
            </Box>
          )}
          {selectedTask.description && (
            <Box marginTop={1} flexDirection="column">
              <Text bold>Description:</Text>
              <Markdown>{selectedTask.description}</Markdown>
            </Box>
          )}
          <Box marginTop={1}>
            <Text dimColor>Created: {selectedTask.createdAt.toLocaleString()}</Text>
          </Box>
        </Box>
        <Box marginTop={1} gap={2}>
          <Text dimColor>space to toggle done</Text>
          <Text dimColor>backspace/q to go back</Text>
        </Box>
      </Box>
    );
  }

  if (tasks.length === 0) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">Tasks</Text>
        </Box>
        <Text dimColor>No tasks found.</Text>
        <Box marginTop={1}>
          <Text dimColor>Press q to exit</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">Tasks ({tasks.length})</Text>
      </Box>
      {tasks.map((task, index) => {
        const isSelected = index === selectedIndex;
        return (
          <Box key={task.id} gap={1}>
            <Text color={isSelected ? 'cyan' : undefined}>{isSelected ? '>' : ' '}</Text>
            <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
            <Text>{task.completed ? '[x]' : '[ ]'}</Text>
            <Text color={getPriorityColor(task.priority)}>{getPriorityLabel(task.priority)}</Text>
            <Text
              strikethrough={task.completed}
              dimColor={task.completed}
              inverse={isSelected}
            >
              {task.title}
            </Text>
            {task.dueDate && (
              <Text dimColor> (due: {formatDate(task.dueDate)})</Text>
            )}
          </Box>
        );
      })}
      <Box marginTop={1} gap={2}>
        <Text dimColor>j/k to navigate</Text>
        <Text dimColor>enter to view</Text>
        <Text dimColor>space to toggle done</Text>
        <Text dimColor>q to exit</Text>
      </Box>
    </Box>
  );
}
