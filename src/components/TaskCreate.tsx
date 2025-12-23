import React, { useState } from 'react';
import { Box, Text, useApp } from 'ink';
import { TextInput } from './TextInput.tsx';
import { SelectInput } from './SelectInput.tsx';
import { taskStore } from '../backend/store.ts';
import type { Task } from '../types/index.ts';

type Step = 'title' | 'description' | 'priority' | 'confirm';

const priorityOptions: { label: string; value: Task['priority'] }[] = [
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' },
];

export function TaskCreate() {
  const { exit } = useApp();
  const [step, setStep] = useState<Step>('title');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [created, setCreated] = useState<Task | null>(null);

  const handleTitleSubmit = () => {
    if (title.trim()) {
      setStep('description');
    }
  };

  const handleDescriptionSubmit = () => {
    setStep('priority');
  };

  const handlePrioritySubmit = () => {
    setStep('confirm');
    const task = taskStore.create({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      completed: false,
    });
    setCreated(task);
    setTimeout(() => exit(), 1500);
  };

  if (created) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Text color="green" bold>Task created successfully!</Text>
        <Box marginTop={1} gap={1}>
          <Text dimColor>Title:</Text>
          <Text>{created.title}</Text>
        </Box>
        {created.description && (
          <Box gap={1}>
            <Text dimColor>Description:</Text>
            <Text>{created.description}</Text>
          </Box>
        )}
        <Box gap={1}>
          <Text dimColor>Priority:</Text>
          <Text>{created.priority}</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Text bold color="cyan" underline>Create New Task</Text>
      <Box marginTop={1} flexDirection="column">
        <TextInput
          label="Title"
          value={title}
          onChange={setTitle}
          onSubmit={handleTitleSubmit}
          placeholder="Enter task title..."
          isActive={step === 'title'}
        />
        {step !== 'title' && (
          <TextInput
            label="Description"
            value={description}
            onChange={setDescription}
            onSubmit={handleDescriptionSubmit}
            placeholder="(optional)"
            isActive={step === 'description'}
          />
        )}
        {(step === 'priority' || step === 'confirm') && (
          <SelectInput
            label="Priority"
            options={priorityOptions}
            value={priority}
            onChange={setPriority}
            onSubmit={handlePrioritySubmit}
            isActive={step === 'priority'}
          />
        )}
      </Box>
      <Box marginTop={1}>
        <Text dimColor>Press Enter to continue, Ctrl+C to cancel</Text>
      </Box>
    </Box>
  );
}
