🗂️ Frontend Team Workflow Board

A responsive Team Workflow / Task Management Board built using React and TypeScript.
The application enables users to create, view, filter, and organize tasks across different workflow stages with a clean and user-friendly interface.

This project is implemented strictly according to the assignment requirements, focusing on UI correctness, core features, and responsiveness.

🚀 Features Implemented
✅ Task Management

Create new tasks using a modal-based form

View tasks grouped by workflow status:

Backlog

In Progress

Done

Each task displays:

Title

Description

Priority badge

🔍 Filtering & Sorting

Search tasks by title or description

Filter tasks by priority (Low / Medium / High)

Sort tasks by:

Last Updated

Created Date

Priority

🎨 UI & Responsiveness

Fully responsive layout (mobile, tablet, desktop)

Modal opens centered instead of inline rendering

Clear visual separation of workflow columns

Priority highlighted using color-coded badges

Accessible form inputs with placeholders and labels

🧱 Tech Stack

React

TypeScript

Vite

CSS (Flexbox & Grid)

📂 Project Structure
src/
├── App.tsx
├── features/
│   └── tasks/
│       ├── components/
│       │   ├── TaskBoard.tsx
│       │   ├── TaskCard.tsx
│       │   ├── TaskFilters.tsx
│       │   ├── TaskFormModal.tsx
│       │   └── types.ts
├── index.css
└── main.tsx

📝 Task Data Model
type Task = {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Backlog' | 'In Progress' | 'Done';
  assignee?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
};

🛠️ Setup Instructions
1️⃣ Clone the Repository
git clone <repository-url>
cd frontend-team-workflow-board

2️⃣ Install Dependencies
npm install

3️⃣ Run the Application
npm run dev

🔍 Design Decisions

Single State Management
Tasks are managed centrally in App.tsx and passed via props.

Controlled Components
All form inputs and filters use controlled state.

Modal-Based Task Creation
Improves UX and prevents layout breaking.

Feature-Oriented Structure
Keeps task-related logic isolated and scalable.

⚠️ Known Limitations

No backend or database integration

Tasks reset on page refresh

Drag-and-drop functionality not included

Task edit/delete not implemented

🌱 Future Enhancements

Persist tasks using LocalStorage or API

Add drag-and-drop between columns

Implement edit & delete actions

Add assignee and tag UI

Improve animations and transitions