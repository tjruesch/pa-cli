import type { Task, Email, CalendarEvent, Note } from '../types/index.ts';

function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

// Helper to create dates relative to now
function daysFromNow(days: number, hours = 9, minutes = 0): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function hoursAgo(hours: number): Date {
  return new Date(Date.now() - hours * 60 * 60 * 1000);
}

// Initial mock data
const tasks: Task[] = [
  {
    id: generateId(),
    title: 'Review quarterly report',
    description: 'Go through the Q4 financial reports',
    completed: false,
    dueDate: daysFromNow(5),
    priority: 'high',
    createdAt: hoursAgo(48),
  },
  {
    id: generateId(),
    title: 'Buy groceries',
    description: 'Milk, eggs, bread, vegetables',
    completed: false,
    priority: 'medium',
    createdAt: hoursAgo(24),
  },
  {
    id: generateId(),
    title: 'Schedule dentist appointment',
    completed: true,
    priority: 'low',
    createdAt: hoursAgo(168),
  },
  {
    id: generateId(),
    title: 'Prepare presentation slides',
    description: 'For the team meeting on Monday',
    completed: false,
    dueDate: daysFromNow(7),
    priority: 'high',
    createdAt: hoursAgo(2),
  },
];

const emails: Email[] = [
  {
    id: generateId(),
    from: 'boss@company.com',
    to: 'me@company.com',
    subject: 'Project Update Required',
    body: 'Please provide an update on the current project status by EOD.',
    read: false,
    starred: true,
    createdAt: hoursAgo(2),
  },
  {
    id: generateId(),
    from: 'newsletter@tech.io',
    to: 'me@company.com',
    subject: 'Weekly Tech Digest',
    body: 'This week in tech: AI breakthroughs, new frameworks, and more...',
    read: true,
    starred: false,
    createdAt: hoursAgo(24),
  },
  {
    id: generateId(),
    from: 'friend@email.com',
    to: 'me@company.com',
    subject: 'Lunch tomorrow?',
    body: 'Hey! Want to grab lunch tomorrow at the usual place?',
    read: false,
    starred: false,
    createdAt: hoursAgo(1),
  },
];

const events: CalendarEvent[] = [
  {
    id: generateId(),
    title: 'Team Standup',
    description: 'Daily team sync',
    startDate: daysFromNow(0, 9, 0),
    endDate: daysFromNow(0, 9, 30),
    createdAt: hoursAgo(24 * 7),
  },
  {
    id: generateId(),
    title: 'Product Review Meeting',
    description: 'Q4 product review with stakeholders',
    startDate: daysFromNow(1, 14, 0),
    endDate: daysFromNow(1, 15, 30),
    location: 'Conference Room A',
    createdAt: hoursAgo(24 * 3),
  },
  {
    id: generateId(),
    title: 'Gym Session',
    startDate: daysFromNow(0, 18, 0),
    endDate: daysFromNow(0, 19, 0),
    location: 'Downtown Fitness',
    createdAt: hoursAgo(48),
  },
  {
    id: generateId(),
    title: 'Dentist Appointment',
    startDate: daysFromNow(3, 10, 0),
    endDate: daysFromNow(3, 11, 0),
    location: 'City Dental Clinic',
    createdAt: hoursAgo(72),
  },
];

const notes: Note[] = [
  {
    id: generateId(),
    title: 'Meeting Notes',
    content: '- Discussed Q1 roadmap\n- Budget approved for new hire\n- Next steps: Create job posting',
    tags: ['work', 'meetings'],
    createdAt: hoursAgo(48),
    updatedAt: hoursAgo(48),
  },
  {
    id: generateId(),
    title: 'Book Recommendations',
    content: '- "Atomic Habits" by James Clear\n- "Deep Work" by Cal Newport\n- "The Pragmatic Programmer"',
    tags: ['personal', 'reading'],
    createdAt: hoursAgo(96),
    updatedAt: hoursAgo(24),
  },
  {
    id: generateId(),
    title: 'Recipe: Pasta Carbonara',
    content: 'Ingredients:\n- 400g spaghetti\n- 200g guanciale\n- 4 egg yolks\n- 100g pecorino romano\n- Black pepper',
    tags: ['recipes', 'cooking'],
    createdAt: hoursAgo(240),
    updatedAt: hoursAgo(240),
  },
];

// Task operations
export const taskStore = {
  getAll: (): Task[] => [...tasks],

  getById: (id: string): Task | undefined => tasks.find(t => t.id === id),

  create: (data: Omit<Task, 'id' | 'createdAt'>): Task => {
    const task: Task = {
      ...data,
      id: generateId(),
      createdAt: new Date(),
    };
    tasks.push(task);
    return task;
  },

  update: (id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>): Task | undefined => {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return undefined;
    tasks[index] = { ...tasks[index]!, ...data };
    return tasks[index];
  },

  delete: (id: string): boolean => {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },

  toggleComplete: (id: string): Task | undefined => {
    const task = tasks.find(t => t.id === id);
    if (!task) return undefined;
    task.completed = !task.completed;
    return task;
  },
};

// Email operations
export const emailStore = {
  getAll: (): Email[] => [...emails],

  getById: (id: string): Email | undefined => emails.find(e => e.id === id),

  getUnread: (): Email[] => emails.filter(e => !e.read),

  create: (data: Omit<Email, 'id' | 'createdAt' | 'read' | 'starred'>): Email => {
    const email: Email = {
      ...data,
      id: generateId(),
      read: false,
      starred: false,
      createdAt: new Date(),
    };
    emails.push(email);
    return email;
  },

  markAsRead: (id: string): Email | undefined => {
    const email = emails.find(e => e.id === id);
    if (!email) return undefined;
    email.read = true;
    return email;
  },

  toggleStar: (id: string): Email | undefined => {
    const email = emails.find(e => e.id === id);
    if (!email) return undefined;
    email.starred = !email.starred;
    return email;
  },

  delete: (id: string): boolean => {
    const index = emails.findIndex(e => e.id === id);
    if (index === -1) return false;
    emails.splice(index, 1);
    return true;
  },
};

// Calendar operations
export const calendarStore = {
  getAll: (): CalendarEvent[] => [...events],

  getById: (id: string): CalendarEvent | undefined => events.find(e => e.id === id),

  getUpcoming: (days: number = 7): CalendarEvent[] => {
    const now = new Date();
    const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return events.filter(e => e.startDate >= now && e.startDate <= future)
      .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  },

  create: (data: Omit<CalendarEvent, 'id' | 'createdAt'>): CalendarEvent => {
    const event: CalendarEvent = {
      ...data,
      id: generateId(),
      createdAt: new Date(),
    };
    events.push(event);
    return event;
  },

  update: (id: string, data: Partial<Omit<CalendarEvent, 'id' | 'createdAt'>>): CalendarEvent | undefined => {
    const index = events.findIndex(e => e.id === id);
    if (index === -1) return undefined;
    events[index] = { ...events[index]!, ...data };
    return events[index];
  },

  delete: (id: string): boolean => {
    const index = events.findIndex(e => e.id === id);
    if (index === -1) return false;
    events.splice(index, 1);
    return true;
  },
};

// Note operations
export const noteStore = {
  getAll: (): Note[] => [...notes],

  getById: (id: string): Note | undefined => notes.find(n => n.id === id),

  getByTag: (tag: string): Note[] => notes.filter(n => n.tags.includes(tag)),

  create: (data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note => {
    const note: Note = {
      ...data,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    notes.push(note);
    return note;
  },

  update: (id: string, data: Partial<Omit<Note, 'id' | 'createdAt' | 'updatedAt'>>): Note | undefined => {
    const index = notes.findIndex(n => n.id === id);
    if (index === -1) return undefined;
    notes[index] = { ...notes[index]!, ...data, updatedAt: new Date() };
    return notes[index];
  },

  delete: (id: string): boolean => {
    const index = notes.findIndex(n => n.id === id);
    if (index === -1) return false;
    notes.splice(index, 1);
    return true;
  },
};
