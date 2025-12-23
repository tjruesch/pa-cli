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
    description: `Go through the **Q4 financial reports** and prepare summary.

Key areas to review:
- Revenue vs projections
- Cost analysis
- \`EBITDA\` margins

> Deadline: EOD Friday`,
    completed: false,
    dueDate: daysFromNow(5),
    priority: 'high',
    createdAt: hoursAgo(48),
  },
  {
    id: generateId(),
    title: 'Buy groceries',
    description: `## Shopping List

- [ ] Milk
- [ ] Eggs (dozen)
- [ ] Bread (*whole wheat*)
- [ ] Vegetables
  - Spinach
  - Tomatoes
  - Onions`,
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
    description: `For the **team meeting** on Monday.

## Topics to Cover

1. Project status update
2. Q1 goals and *milestones*
3. Team assignments

Use the template from \`/shared/templates/presentation.pptx\``,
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
    body: `Hi,

Please provide an update on the current project status by **EOD**. I need the following:

1. Current sprint progress
2. Any blockers or risks
3. Timeline for next milestone

> Remember: The stakeholder meeting is on Friday!

Thanks,
*Management*`,
    read: false,
    starred: true,
    createdAt: hoursAgo(2),
  },
  {
    id: generateId(),
    from: 'newsletter@tech.io',
    to: 'me@company.com',
    subject: 'Weekly Tech Digest',
    body: `# This Week in Tech

## Highlights

- **AI Breakthroughs**: New language models achieve unprecedented performance
- **Framework Updates**: React 19 and Vue 4 announced
- **Security Alert**: Critical vulnerability in \`openssl\` - update immediately

## Upcoming Events

| Event | Date | Location |
|-------|------|----------|
| TechConf 2024 | Jan 15 | SF |
| DevSummit | Jan 22 | NYC |

---

*Stay curious, keep coding!*`,
    read: true,
    starred: false,
    createdAt: hoursAgo(24),
  },
  {
    id: generateId(),
    from: 'friend@email.com',
    to: 'me@company.com',
    subject: 'Lunch tomorrow?',
    body: `Hey!

Want to grab lunch tomorrow at the usual place? I was thinking:

- **Option 1**: Thai place on 5th street
- **Option 2**: New ramen spot everyone's talking about

Let me know what works for you! :ramen:`,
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
    content: `# Q1 Planning Meeting

## Attendees
Sarah, Mike, *and* the whole product team

## Key Decisions

1. **Roadmap approved** for Q1
2. Budget approved for new hire
3. Timeline: Launch by *March 15th*

## Action Items

- [ ] Create job posting - @Sarah
- [ ] Update project timeline - @Mike
- [ ] Schedule follow-up meeting

> Note: CEO wants weekly updates starting next Monday`,
    tags: ['work', 'meetings'],
    createdAt: hoursAgo(48),
    updatedAt: hoursAgo(48),
  },
  {
    id: generateId(),
    title: 'Book Recommendations',
    content: `# Reading List 2024

## Productivity
- **Atomic Habits** by James Clear - *Currently reading*
- **Deep Work** by Cal Newport

## Programming
- **The Pragmatic Programmer** - A must-read classic
- **Clean Code** by Robert C. Martin

## Quotes I Liked

> "You do not rise to the level of your goals. You fall to the level of your systems."
> — James Clear

---

*Goal: Read 2 books per month*`,
    tags: ['personal', 'reading'],
    createdAt: hoursAgo(96),
    updatedAt: hoursAgo(24),
  },
  {
    id: generateId(),
    title: 'Recipe: Pasta Carbonara',
    content: `# Pasta Carbonara :spaghetti:

## Ingredients

| Item | Amount |
|------|--------|
| Spaghetti | 400g |
| Guanciale | 200g |
| Egg yolks | 4 |
| Pecorino Romano | 100g |
| Black pepper | to taste |

## Instructions

1. Cook pasta in **salted** water until *al dente*
2. Crisp the guanciale in a pan
3. Mix egg yolks with grated pecorino
4. Combine everything \`off the heat\`

> **Pro tip**: Never add cream - that's not authentic!`,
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
