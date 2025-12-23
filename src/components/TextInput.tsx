import React, { useState, useEffect } from 'react';
import { Box, Text, useInput } from 'ink';

interface TextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  isActive?: boolean;
}

export function TextInput({ label, value, onChange, onSubmit, placeholder = '', isActive = true }: TextInputProps) {
  useInput((input, key) => {
    if (!isActive) return;

    if (key.return) {
      onSubmit();
    } else if (key.backspace || key.delete) {
      onChange(value.slice(0, -1));
    } else if (!key.ctrl && !key.meta && input) {
      onChange(value + input);
    }
  }, { isActive });

  return (
    <Box>
      <Text bold color="cyan">{label}: </Text>
      <Text>{value || <Text dimColor>{placeholder}</Text>}</Text>
      {isActive && <Text color="cyan">|</Text>}
    </Box>
  );
}
