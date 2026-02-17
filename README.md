```````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````# Task Board Application

A Kanban-style task management application built with Next.js, TypeScript, Tailwind CSS, and Zustand.

## Features

- **Authentication**: Simple static login (`intern@demo.com` / `intern123`).
- **Kanban Board**: Drag-and-drop tasks between Todo, Doing, and Done columns.
- **Task Management**: Create, edit, and delete tasks with priorities, due dates, and tags.
- **Persistence**: All data is saved to `localStorage`.
- **Activity Log**: Tracks all board actions.
- **Search & Filter**: Find tasks by title or filter by priority.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS, Shadcn UI
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit 
- **Forms**: React Hook Form + Zod
- **Testing**: Vitest

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## Running Tests

To run the unit tests for the task store logic:

```bash
npm run test
```

## Build

To build the application for production:

```bash
npm run build
```

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
