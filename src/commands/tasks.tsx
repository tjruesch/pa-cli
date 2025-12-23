import React from 'react';
import { render, Box, Text } from 'ink';
import { InteractiveTaskList } from '../components/InteractiveTaskList.tsx';
import { TaskCreate } from '../components/TaskCreate.tsx';
import { taskStore } from '../backend/store.ts';

export function runTasksCommand(args: string[]) {
  const subcommand = args[0];

  if (!subcommand) {
    // Interactive task list
    const tasks = taskStore.getAll();
    render(<InteractiveTaskList initialTasks={tasks} />);
    return;
  }

  if (subcommand === 'create') {
    const titleArg = args.slice(1).join(' ').trim();

    if (titleArg) {
      // Quick create with title
      const task = taskStore.create({
        title: titleArg,
        completed: false,
        priority: 'medium',
      });
      render(
        <Box flexDirection="column" paddingY={1}>
          <Text color="green" bold>Task created!</Text>
          <Box marginTop={1} gap={1}>
            <Text dimColor>Title:</Text>
            <Text>{task.title}</Text>
          </Box>
        </Box>
      );
    } else {
      // Interactive create
      render(<TaskCreate />);
    }
    return;
  }

  if (subcommand === 'done') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide a task ID or number</Text>
        </Box>
      );
      return;
    }

    // Try to find by index first
    const index = parseInt(id, 10);
    const tasks = taskStore.getAll();

    if (!isNaN(index) && index > 0 && index <= tasks.length) {
      const task = tasks[index - 1]!;
      const updated = taskStore.toggleComplete(task.id);
      if (updated) {
        render(
          <Box paddingY={1}>
            <Text color="green">
              {updated.completed ? '✓' : '○'} Task "{updated.title}" marked as {updated.completed ? 'completed' : 'incomplete'}
            </Text>
          </Box>
        );
        return;
      }
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Task not found</Text>
      </Box>
    );
    return;
  }

  if (subcommand === 'delete') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide a task number</Text>
        </Box>
      );
      return;
    }

    const index = parseInt(id, 10);
    const tasks = taskStore.getAll();

    if (!isNaN(index) && index > 0 && index <= tasks.length) {
      const task = tasks[index - 1]!;
      const deleted = taskStore.delete(task.id);
      if (deleted) {
        render(
          <Box paddingY={1}>
            <Text color="yellow">Deleted task: "{task.title}"</Text>
          </Box>
        );
        return;
      }
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Task not found</Text>
      </Box>
    );
    return;
  }

  // Unknown subcommand - show help
  render(
    <Box flexDirection="column" paddingY={1}>
      <Text color="cyan" bold>Tasks Commands:</Text>
      <Box marginTop={1} flexDirection="column">
        <Text>  pa tasks              - List all tasks</Text>
        <Text>  pa tasks create       - Create task interactively</Text>
        <Text>  pa tasks create "..." - Quick create task with title</Text>
        <Text>  pa tasks done [n]     - Toggle task completion</Text>
        <Text>  pa tasks delete [n]   - Delete a task</Text>
      </Box>
    </Box>
  );
}
