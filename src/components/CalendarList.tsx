import React from 'react';
import { Box, Text } from 'ink';
import type { CalendarEvent } from '../types/index.ts';

interface CalendarListProps {
  events: CalendarEvent[];
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function CalendarList({ events }: CalendarListProps) {
  if (events.length === 0) {
    return (
      <Box paddingY={1}>
        <Text dimColor>No upcoming events found.</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">Upcoming Events ({events.length})</Text>
      </Box>
      {events.map((event, index) => (
        <Box key={event.id} flexDirection="column" marginBottom={1}>
          <Box gap={1}>
            <Text dimColor>{String(index + 1).padStart(2, ' ')}.</Text>
            <Text color="blue">{formatDate(event.startDate)}</Text>
            <Text bold>{event.title}</Text>
          </Box>
          <Box marginLeft={4} gap={1}>
            <Text dimColor>
              {formatTime(event.startDate)} - {formatTime(event.endDate)}
            </Text>
            {event.location && (
              <Text dimColor>@ {event.location}</Text>
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
