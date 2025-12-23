import React from 'react';
import { render, Box, Text } from 'ink';
import { EmailList } from '../components/EmailList.tsx';
import { emailStore } from '../backend/store.ts';

export function runEmailsCommand(args: string[]) {
  const subcommand = args[0];

  if (!subcommand) {
    // List all emails
    const emails = emailStore.getAll();
    render(<EmailList emails={emails} />);
    return;
  }

  if (subcommand === 'unread') {
    const emails = emailStore.getUnread();
    render(
      <Box flexDirection="column" paddingY={1}>
        <Text bold color="cyan">Unread Emails ({emails.length})</Text>
        <EmailList emails={emails} />
      </Box>
    );
    return;
  }

  if (subcommand === 'read') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide an email number</Text>
        </Box>
      );
      return;
    }

    const index = parseInt(id, 10);
    const emails = emailStore.getAll();

    if (!isNaN(index) && index > 0 && index <= emails.length) {
      const email = emails[index - 1]!;
      emailStore.markAsRead(email.id);

      render(
        <Box flexDirection="column" paddingY={1}>
          <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
            <Box gap={1}>
              <Text bold>From:</Text>
              <Text>{email.from}</Text>
            </Box>
            <Box gap={1}>
              <Text bold>To:</Text>
              <Text>{email.to}</Text>
            </Box>
            <Box gap={1}>
              <Text bold>Subject:</Text>
              <Text>{email.subject}</Text>
            </Box>
            <Box gap={1}>
              <Text bold>Date:</Text>
              <Text>{email.createdAt.toLocaleString()}</Text>
            </Box>
            <Box marginTop={1}>
              <Text>{email.body}</Text>
            </Box>
          </Box>
        </Box>
      );
      return;
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Email not found</Text>
      </Box>
    );
    return;
  }

  if (subcommand === 'star') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide an email number</Text>
        </Box>
      );
      return;
    }

    const index = parseInt(id, 10);
    const emails = emailStore.getAll();

    if (!isNaN(index) && index > 0 && index <= emails.length) {
      const email = emails[index - 1]!;
      const updated = emailStore.toggleStar(email.id);
      if (updated) {
        render(
          <Box paddingY={1}>
            <Text color="yellow">
              {updated.starred ? '★' : '☆'} Email "{updated.subject}" {updated.starred ? 'starred' : 'unstarred'}
            </Text>
          </Box>
        );
        return;
      }
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Email not found</Text>
      </Box>
    );
    return;
  }

  // Unknown subcommand - show help
  render(
    <Box flexDirection="column" paddingY={1}>
      <Text color="cyan" bold>Email Commands:</Text>
      <Box marginTop={1} flexDirection="column">
        <Text>  pa emails           - List all emails</Text>
        <Text>  pa emails unread    - List unread emails</Text>
        <Text>  pa emails read [n]  - Read an email</Text>
        <Text>  pa emails star [n]  - Toggle star on email</Text>
      </Box>
    </Box>
  );
}
