import React from 'react';
import { Box, Text } from 'ink';
import type { Email } from '../types/index.ts';

interface EmailListProps {
  emails: Email[];
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function EmailList({ emails }: EmailListProps) {
  if (emails.length === 0) {
    return (
      <Box paddingY={1}>
        <Text dimColor>No emails found.</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">Inbox ({emails.length})</Text>
      </Box>
      {emails.map((email, index) => (
        <Box key={email.id} gap={1}>
          <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
          <Text color={email.starred ? 'yellow' : undefined}>{email.starred ? '*' : ' '}</Text>
          <Text bold={!email.read}>{email.read ? ' ' : '>'}</Text>
          <Box width={20}>
            <Text wrap="truncate" bold={!email.read}>{email.from}</Text>
          </Box>
          <Box flexGrow={1}>
            <Text wrap="truncate" bold={!email.read}>{email.subject}</Text>
          </Box>
          <Text dimColor>{formatDate(email.createdAt)}</Text>
        </Box>
      ))}
    </Box>
  );
}
