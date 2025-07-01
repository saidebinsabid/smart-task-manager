# 📝 Smart Task Manager

A simple and responsive task management app built with **Next.js** and **Tailwind CSS**. Users can create, update, delete, and view tasks with subtasks. Data persists using **LocalStorage**. The app is optimized for static deployment (Netlify-ready).

---

## 🚀 Live Project

🔗 [Live Demo](https://smart-task-manager-passlimits.netlify.app/)  

---

## 📁 Project Folder Structure

```
smart-task-manager/
├── public/
│ └── project.ico
├── components/
│ ├── TaskCard.tsx
│ ├── TaskForm.tsx
│ └── EditTaskModal.tsx
├── app/
│ └── page.tsx
├── types/
│ └── task.ts
├── styles/
│ └── globals.css 
├── next.config.js
├── netlify.toml 
└── README.md
```

---

## 🛠️ Project Setup & Run (Step-by-Step)

### 1. Clone the Repository

```bash
git clone https://github.com/saidebinsabid/smart-task-manager.git
cd smart-task-manager
```
### 2. Create a ```.env``` to keep Gemini API key
```
cp .env.example .env
```
### 3. Install Dependencies
```
npm install
```
### 4. Run the Project Locally
```
npm run dev
```
---

## 📌 Features

- **Add, Edit, Delete Tasks**  
  Easily manage your to-do items with full CRUD functionality.

- **Task Status: Pending / Completed**  
  Track your task progress using a built-in status system.

- **Subtask Suggestions**  
  Automatically generate helpful subtasks for better planning.

- **Data Saved in Browser (LocalStorage)**  
  Your tasks persist even after refreshing or closing the browser.

- **Responsive Design (Tailwind CSS)**  
  Looks great on desktop, tablet, and mobile devices.

- **Static Deployment Support (Netlify)**  
  Optimized for Netlify hosting using Next.js static export.


