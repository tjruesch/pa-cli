import React, { useState } from 'react';
import { Box, Text, useInput } from 'ink';

interface SelectInputProps<T extends string> {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  onSubmit: () => void;
  isActive?: boolean;
}

export function SelectInput<T extends string>({
  label,
  options,
  value,
  onChange,
  onSubmit,
  isActive = true
}: SelectInputProps<T>) {
  const currentIndex = options.findIndex(o => o.value === value);

  useInput((input, key) => {
    if (!isActive) return;

    if (key.return) {
      onSubmit();
    } else if (key.leftArrow || input === 'h') {
      const newIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
      onChange(options[newIndex]!.value);
    } else if (key.rightArrow || input === 'l') {
      const newIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
      onChange(options[newIndex]!.value);
    }
  }, { isActive });

  return (
    <Box>
      <Text bold color="cyan">{label}: </Text>
      {options.map((option, index) => (
        <Box key={option.value} marginRight={1}>
          <Text
            color={option.value === value ? 'green' : undefined}
            bold={option.value === value}
            inverse={option.value === value && isActive}
          >
            {option.label}
          </Text>
        </Box>
      ))}
      {isActive && <Text dimColor>(← →)</Text>}
    </Box>
  );
}
