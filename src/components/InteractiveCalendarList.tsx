import React, { useState } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import type { CalendarEvent } from '../types/index.ts';

interface InteractiveCalendarListProps {
  initialEvents: CalendarEvent[];
  title?: string;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

type View = 'list' | 'detail';

export function InteractiveCalendarList({ initialEvents, title = 'Upcoming Events' }: InteractiveCalendarListProps) {
  const [events] = useState<CalendarEvent[]>(initialEvents);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [view, setView] = useState<View>('list');
  const { exit } = useApp();

  const selectedEvent = events[selectedIndex];

  useInput((input, key) => {
    if (view === 'detail') {
      if (key.escape || input === 'q' || key.backspace) {
        setView('list');
      }
      return;
    }

    // List view controls
    if (events.length === 0) {
      if (input === 'q' || key.escape) {
        exit();
      }
      return;
    }

    if (key.upArrow || input === 'k') {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : events.length - 1));
    } else if (key.downArrow || input === 'j') {
      setSelectedIndex(prev => (prev < events.length - 1 ? prev + 1 : 0));
    } else if (key.return) {
      setView('detail');
    } else if (input === 'q' || key.escape) {
      exit();
    }
  });

  if (view === 'detail' && selectedEvent) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box borderStyle="single" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
          <Text bold color="cyan">{selectedEvent.title}</Text>
          <Box marginTop={1} gap={1}>
            <Text bold>Date:</Text>
            <Text color="blue">{formatDate(selectedEvent.startDate)}</Text>
          </Box>
          <Box gap={1}>
            <Text bold>Time:</Text>
            <Text>{formatTime(selectedEvent.startDate)} - {formatTime(selectedEvent.endDate)}</Text>
          </Box>
          {selectedEvent.location && (
            <Box gap={1}>
              <Text bold>Location:</Text>
              <Text>{selectedEvent.location}</Text>
            </Box>
          )}
          {selectedEvent.description && (
            <Box marginTop={1} flexDirection="column">
              <Text bold>Description:</Text>
              <Text>{selectedEvent.description}</Text>
            </Box>
          )}
          <Box marginTop={1}>
            <Text dimColor>Created: {selectedEvent.createdAt.toLocaleString()}</Text>
          </Box>
        </Box>
        <Box marginTop={1} gap={2}>
          <Text dimColor>backspace/q to go back</Text>
        </Box>
      </Box>
    );
  }

  if (events.length === 0) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">{title}</Text>
        </Box>
        <Text dimColor>No upcoming events found.</Text>
        <Box marginTop={1}>
          <Text dimColor>Press q to exit</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">{title} ({events.length})</Text>
      </Box>
      {events.map((event, index) => {
        const isSelected = index === selectedIndex;
        return (
          <Box key={event.id} flexDirection="column" marginBottom={1}>
            <Box gap={1}>
              <Text color={isSelected ? 'cyan' : undefined}>{isSelected ? '>' : ' '}</Text>
              <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
              <Text color="blue">{formatDate(event.startDate)}</Text>
              <Text bold inverse={isSelected}>{event.title}</Text>
            </Box>
            <Box marginLeft={5} gap={1}>
              <Text dimColor>
                {formatTime(event.startDate)} - {formatTime(event.endDate)}
              </Text>
              {event.location && (
                <Text dimColor>@ {event.location}</Text>
              )}
            </Box>
          </Box>
        );
      })}
      <Box marginTop={1} gap={2}>
        <Text dimColor>j/k to navigate</Text>
        <Text dimColor>enter to view</Text>
        <Text dimColor>q to exit</Text>
      </Box>
    </Box>
  );
}
