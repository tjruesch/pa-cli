import React, { useState } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import { Markdown } from './Markdown.tsx';
import type { Email } from '../types/index.ts';
import { emailStore } from '../backend/store.ts';

interface InteractiveEmailListProps {
  initialEmails: Email[];
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

type View = 'list' | 'detail' | 'reply';

export function InteractiveEmailList({ initialEmails }: InteractiveEmailListProps) {
  const [emails, setEmails] = useState<Email[]>(initialEmails);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [view, setView] = useState<View>('list');
  const [replyContent, setReplyContent] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const { exit } = useApp();

  const selectedEmail = emails[selectedIndex];

  useInput((input, key) => {
    if (view === 'reply') {
      if (key.escape) {
        // Exit reply mode, go back to detail
        setView('detail');
        setReplyContent('');
        setShowPreview(false);
      } else if (key.ctrl && input === 'p') {
        // Toggle preview mode
        setShowPreview(prev => !prev);
      } else if (key.ctrl && input === 's') {
        // "Send" - for now just go back to detail (not functional)
        setView('detail');
        setReplyContent('');
        setShowPreview(false);
      } else if (!showPreview) {
        // Only allow editing when not in preview mode
        if (key.backspace || key.delete) {
          setReplyContent(prev => prev.slice(0, -1));
        } else if (key.return) {
          setReplyContent(prev => prev + '\n');
        } else if (!key.ctrl && !key.meta && input) {
          setReplyContent(prev => prev + input);
        }
      }
      return;
    }

    if (view === 'detail') {
      if (key.escape || input === 'q' || key.backspace) {
        setView('list');
      } else if (input === 'r' && selectedEmail) {
        // Enter reply mode
        setView('reply');
        setReplyContent('');
        setShowPreview(false);
      } else if (input === ' ' && selectedEmail) {
        // Toggle read status
        if (selectedEmail.read) {
          // Mark as unread by accessing the store directly
          const email = emailStore.getById(selectedEmail.id);
          if (email) {
            email.read = false;
            setEmails([...emailStore.getAll()]);
          }
        } else {
          emailStore.markAsRead(selectedEmail.id);
          setEmails([...emailStore.getAll()]);
        }
      } else if (input === 's' && selectedEmail) {
        emailStore.toggleStar(selectedEmail.id);
        setEmails([...emailStore.getAll()]);
      }
      return;
    }

    // List view controls
    if (emails.length === 0) {
      if (input === 'q' || key.escape) {
        exit();
      }
      return;
    }

    if (key.upArrow || input === 'k') {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : emails.length - 1));
    } else if (key.downArrow || input === 'j') {
      setSelectedIndex(prev => (prev < emails.length - 1 ? prev + 1 : 0));
    } else if (key.return && selectedEmail) {
      // Mark as read when opening
      emailStore.markAsRead(selectedEmail.id);
      setEmails([...emailStore.getAll()]);
      setView('detail');
    } else if (input === ' ' && selectedEmail) {
      // Toggle read/unread status
      const email = emailStore.getById(selectedEmail.id);
      if (email) {
        email.read = !email.read;
        setEmails([...emailStore.getAll()]);
      }
    } else if (input === 's' && selectedEmail) {
      emailStore.toggleStar(selectedEmail.id);
      setEmails([...emailStore.getAll()]);
    } else if (input === 'q' || key.escape) {
      exit();
    }
  });

  if (view === 'reply' && selectedEmail) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
          <Box gap={1}>
            <Text bold color="cyan">Reply to: {selectedEmail.subject}</Text>
          </Box>
          <Box marginTop={1} gap={1}>
            <Text bold>To:</Text>
            <Text>{selectedEmail.from}</Text>
          </Box>
          <Box marginTop={1} flexDirection="column">
            <Box gap={1}>
              <Text bold color={showPreview ? 'green' : 'cyan'}>
                {showPreview ? 'Preview:' : 'Compose:'}
              </Text>
              <Text dimColor>
                {showPreview ? '(viewing markdown)' : '(supports markdown)'}
              </Text>
            </Box>
            <Box
              marginTop={1}
              borderStyle="round"
              borderColor={showPreview ? 'green' : 'gray'}
              paddingX={1}
              paddingY={1}
              minHeight={5}
            >
              {showPreview ? (
                replyContent ? (
                  <Markdown>{replyContent}</Markdown>
                ) : (
                  <Text dimColor>Nothing to preview yet...</Text>
                )
              ) : (
                <Box flexDirection="column">
                  <Text>{replyContent}<Text color="cyan">|</Text></Text>
                  {!replyContent && <Text dimColor>Start typing your reply...</Text>}
                </Box>
              )}
            </Box>
          </Box>
        </Box>
        <Box marginTop={1} gap={2}>
          <Text dimColor>ctrl+p to {showPreview ? 'edit' : 'preview'}</Text>
          <Text dimColor>ctrl+s to send (not functional)</Text>
          <Text dimColor>esc to cancel</Text>
        </Box>
      </Box>
    );
  }

  if (view === 'detail' && selectedEmail) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
          <Box gap={1}>
            <Text color={selectedEmail.starred ? 'yellow' : undefined}>
              {selectedEmail.starred ? '*' : ' '}
            </Text>
            <Text bold={!selectedEmail.read}>{selectedEmail.read ? ' ' : '>'}</Text>
            <Text bold color="cyan">{selectedEmail.subject}</Text>
          </Box>
          <Box marginTop={1} gap={1}>
            <Text bold>From:</Text>
            <Text>{selectedEmail.from}</Text>
          </Box>
          <Box gap={1}>
            <Text bold>To:</Text>
            <Text>{selectedEmail.to}</Text>
          </Box>
          <Box gap={1}>
            <Text bold>Date:</Text>
            <Text>{selectedEmail.createdAt.toLocaleString()}</Text>
          </Box>
          <Box marginTop={1}>
            <Markdown>{selectedEmail.body}</Markdown>
          </Box>
        </Box>
        <Box marginTop={1} gap={2}>
          <Text dimColor>r to reply</Text>
          <Text dimColor>space to toggle read/unread</Text>
          <Text dimColor>s to toggle star</Text>
          <Text dimColor>backspace/q to go back</Text>
        </Box>
      </Box>
    );
  }

  if (emails.length === 0) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">Inbox</Text>
        </Box>
        <Text dimColor>No emails found.</Text>
        <Box marginTop={1}>
          <Text dimColor>Press q to exit</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">Inbox ({emails.length})</Text>
      </Box>
      {emails.map((email, index) => {
        const isSelected = index === selectedIndex;
        return (
          <Box key={email.id} gap={1}>
            <Text color={isSelected ? 'cyan' : undefined}>{isSelected ? '>' : ' '}</Text>
            <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
            <Text color={email.starred ? 'yellow' : undefined}>{email.starred ? '*' : ' '}</Text>
            <Text bold={!email.read}>{email.read ? ' ' : '>'}</Text>
            <Box width={20}>
              <Text wrap="truncate" bold={!email.read} inverse={isSelected}>{email.from}</Text>
            </Box>
            <Box flexGrow={1}>
              <Text wrap="truncate" bold={!email.read} inverse={isSelected}>{email.subject}</Text>
            </Box>
            <Text dimColor>{formatDate(email.createdAt)}</Text>
          </Box>
        );
      })}
      <Box marginTop={1} gap={2}>
        <Text dimColor>j/k to navigate</Text>
        <Text dimColor>enter to read</Text>
        <Text dimColor>space to toggle read/unread</Text>
        <Text dimColor>s to star</Text>
        <Text dimColor>q to exit</Text>
      </Box>
    </Box>
  );
}
