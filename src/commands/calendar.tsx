import React from 'react';
import { render, Box, Text } from 'ink';
import { CalendarList } from '../components/CalendarList.tsx';
import { calendarStore } from '../backend/store.ts';

export function runCalendarCommand(args: string[]) {
  const subcommand = args[0];

  if (!subcommand) {
    // List upcoming events
    const events = calendarStore.getUpcoming(7);
    render(<CalendarList events={events} />);
    return;
  }

  if (subcommand === 'all') {
    const events = calendarStore.getAll();
    render(<CalendarList events={events} />);
    return;
  }

  if (subcommand === 'today') {
    const events = calendarStore.getUpcoming(1);
    render(
      <Box flexDirection="column" paddingY={1}>
        <Text bold color="cyan">Today's Events</Text>
        <CalendarList events={events} />
      </Box>
    );
    return;
  }

  if (subcommand === 'create') {
    const title = args.slice(1).join(' ').trim();

    if (!title) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide an event title: pa calendar create "Meeting"</Text>
        </Box>
      );
      return;
    }

    // Create event starting now, lasting 1 hour
    const startDate = new Date();
    startDate.setMinutes(0, 0, 0);
    startDate.setHours(startDate.getHours() + 1);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);

    const event = calendarStore.create({
      title,
      startDate,
      endDate,
    });

    render(
      <Box flexDirection="column" paddingY={1}>
        <Text color="green" bold>Event created!</Text>
        <Box marginTop={1} gap={1}>
          <Text dimColor>Title:</Text>
          <Text>{event.title}</Text>
        </Box>
        <Box gap={1}>
          <Text dimColor>Start:</Text>
          <Text>{event.startDate.toLocaleString()}</Text>
        </Box>
        <Box gap={1}>
          <Text dimColor>End:</Text>
          <Text>{event.endDate.toLocaleString()}</Text>
        </Box>
      </Box>
    );
    return;
  }

  if (subcommand === 'delete') {
    const id = args[1];
    if (!id) {
      render(
        <Box paddingY={1}>
          <Text color="red">Please provide an event number</Text>
        </Box>
      );
      return;
    }

    const index = parseInt(id, 10);
    const events = calendarStore.getAll();

    if (!isNaN(index) && index > 0 && index <= events.length) {
      const event = events[index - 1]!;
      const deleted = calendarStore.delete(event.id);
      if (deleted) {
        render(
          <Box paddingY={1}>
            <Text color="yellow">Deleted event: "{event.title}"</Text>
          </Box>
        );
        return;
      }
    }

    render(
      <Box paddingY={1}>
        <Text color="red">Event not found</Text>
      </Box>
    );
    return;
  }

  // Unknown subcommand - show help
  render(
    <Box flexDirection="column" paddingY={1}>
      <Text color="cyan" bold>Calendar Commands:</Text>
      <Box marginTop={1} flexDirection="column">
        <Text>  pa calendar              - Show upcoming events (7 days)</Text>
        <Text>  pa calendar all          - Show all events</Text>
        <Text>  pa calendar today        - Show today's events</Text>
        <Text>  pa calendar create "..." - Create a new event</Text>
        <Text>  pa calendar delete [n]   - Delete an event</Text>
      </Box>
    </Box>
  );
}
