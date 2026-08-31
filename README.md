# 📝 My To-Do List Application

A modern, responsive, and feature-rich To-Do List web application built with vanilla HTML, CSS, and JavaScript. Organize your daily tasks with ease using a clean and intuitive interface.

**Live Demo:** Simply open `index.html` in your browser to get started!

---

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with priority and due dates
- ✅ **Manage Tasks** - Edit, delete, and mark tasks as complete
- ✅ **Task Completion** - Toggle tasks between pending and completed states
- ✅ **Priorities** - Assign High, Medium, or Low priority to each task
- ✅ **Due Dates** - Set and track task due dates
- ✅ **Search** - Find tasks by keyword instantly
- ✅ **Filter & Sort** - Filter by status, priority, and sort by date or priority
- ✅ **Statistics** - View total, active, and completed task counts in real-time
- ✅ **Local Storage** - Tasks persist automatically between sessions
- ✅ **Input Validation** - Prevents empty tasks and validates all inputs
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation
- ✅ **Clean UI** - Modern design with smooth animations and transitions

---

## 🎯 Project Structure

```
todo-list/
│
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Complete styling with CSS variables
├── js/
│   └── script.js          # Vanilla JavaScript application logic
├── README.md              # This file
└── LICENSE                # Project license
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge, etc.)
- No backend server required
- No additional dependencies needed

### Installation

1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/sharonthecr7-cloud/todo-list.git
   cd todo-list
   ```

2. **Open in your browser:**
   - **Option A:** Double-click `index.html` to open it directly
   - **Option B:** Right-click `index.html` → "Open with" → Select your browser
   - **Option C:** Use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (with http-server)
     npx http-server
     ```
   - Then navigate to `http://localhost:8000` in your browser

3. **Start managing your tasks!**

---

## 📖 How to Use

### Adding a Task

1. Enter your task description in the "Enter a new task..." input field
2. Optionally select a priority (Low, Medium, High)
3. Optionally set a due date
4. Click "Add Task" or press Enter
5. Your task appears in the task list

**Tips:**
- Task descriptions cannot be empty
- Default priority is "Medium"
- Due dates are optional
- The app saves automatically

### Managing Tasks

#### Mark as Complete/Incomplete
- Click the checkbox next to a task to mark it as complete
- Completed tasks show with a strikethrough effect
- Click again to mark as pending

#### Edit a Task
- Click the "✏️ Edit" button on any task
- Modify the description, priority, or due date
- Click "Save Changes" to update
- Click "Cancel" to discard changes

#### Delete a Task
- Click the "🗑️ Delete" button on any task
- Confirm the deletion in the dialog
- The task is permanently removed

### Searching and Filtering

#### Search Tasks
1. Enter keywords in the "Search tasks..." field
2. Results update instantly as you type
3. Search works across task descriptions, priority, and status

#### Filter by Status
- **All Tasks** - Show all tasks
- **Active** - Show only pending tasks
- **Completed** - Show only completed tasks

#### Filter by Priority
- Select a priority level to show only tasks with that priority
- Choose "All Priorities" to show tasks of all priorities

#### Sort Tasks
- **Newest First** - Most recently created tasks appear first
- **Oldest First** - Oldest tasks appear first
- **Due Date** - Tasks sorted by due date (soonest first)
- **Priority** - Tasks sorted by priority (High → Medium → Low)

### Statistics

The statistics section displays:
- **Total Tasks** - Total number of tasks created
- **Active** - Number of pending tasks
- **Completed** - Number of completed tasks

These update automatically whenever you add, edit, or complete a task.

### Clear Completed Tasks

1. Click the "🗑️ Clear Completed" button
2. Confirm the action in the dialog
3. All completed tasks are removed instantly

---

## 🛠️ Technical Details

### HTML Structure (`index.html`)

- **Semantic HTML5** with proper `<header>`, `<main>`, `<section>` tags
- **Form controls** with labels and ARIA attributes for accessibility
- **Modal dialog** for editing tasks
- **Responsive viewport** meta tag for mobile devices

### CSS Features (`css/style.css`)

- **CSS Variables** for easy customization of colors, spacing, and typography
- **Responsive Grid Layout** using CSS Grid and Flexbox
- **Mobile-First Design** with media queries for tablets and mobile
- **Smooth Animations** and transitions (slideIn, modalSlideIn)
- **Accessibility Features** including focus states, high contrast colors
- **Dark Mode Ready** - Can be easily extended for dark mode support

#### Key CSS Variables:
```css
--primary-color: #4f46e5
--danger-color: #ef4444
--success-color: #10b981
--bg-primary: #ffffff
--text-primary: #1e293b
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
/* ... and many more! */
```

### JavaScript (`js/script.js`)

#### TaskManager Class
The core of the application with methods:

**Task Operations:**
- `addTask()` - Add a new task
- `toggleTask(taskId)` - Mark task complete/incomplete
- `deleteTask(taskId)` - Delete a task
- `handleEditTask(e)` - Update task details

**UI Management:**
- `render()` - Render tasks to DOM
- `renderTasks()` - Create task HTML elements
- `openEditModal(taskId)` - Show edit dialog
- `closeModal()` - Hide edit dialog

**Filtering & Searching:**
- `getFilteredTasks()` - Apply all filters and search
- `filterTasks(status, priority)` - Filter by status and priority
- `searchTasks(keyword)` - Search tasks by keyword
- `sortTasks(method)` - Sort by different criteria

**Data Persistence:**
- `saveTasks()` - Save to localStorage
- `loadTasks()` - Load from localStorage
- `updateStatistics()` - Update statistics display

**Utilities:**
- `formatDate(dateString)` - Format dates for display
- `getPriorityEmoji(priority)` - Get emoji for priority level
- `escapeHTML(text)` - Prevent XSS attacks

---

## 💾 Local Storage

### How It Works

The application uses the browser's **localStorage API** to persist data:

1. **Automatic Saving** - Tasks are saved whenever you add, edit, delete, or toggle completion
2. **Session Persistence** - Tasks remain available after closing the browser
3. **Page Refresh** - Tasks load automatically when you reopen the page
4. **Data Format** - Tasks stored as JSON array with the key `'todoListTasks'`

### Data Structure

Each task is stored as an object:
```javascript
{
    id: 1693468800000,              // Unique timestamp-based ID
    description: "Buy groceries",   // Task title
    priority: "high",               // low, medium, or high
    dueDate: "2026-09-15",         // YYYY-MM-DD format or null
    completed: false,               // true or false
    createdAt: "2026-08-31T..."    // ISO 8601 timestamp
}
```

### Storage Inspector

To view saved tasks in your browser:

1. Open DevTools (F12 or Ctrl+Shift+I)
2. Go to **Application** → **Local Storage** → Your site
3. Look for the key `'todoListTasks'`
4. View or edit the JSON data directly

### Clear Storage

To clear all tasks:
```javascript
// In browser console
localStorage.removeItem('todoListTasks');
```

---

## 🎨 Customization

### Change Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #your-color;
    --danger-color: #your-color;
    /* ... other colors ... */
}
```

### Change Font

Replace the font family in CSS variables:
```css
--font-family: 'Your Font Name', sans-serif;
```

### Adjust Spacing

Modify the spacing variables:
```css
--spacing-md: 1.5rem;  /* Increase spacing */
--spacing-lg: 2rem;
```

---

## ♿ Accessibility Features

The application is built with accessibility in mind:

- **Semantic HTML** - Proper use of `<label>`, `<button>`, form controls
- **ARIA Labels** - All inputs and buttons have descriptive ARIA labels
- **Keyboard Navigation** - Full keyboard support for all functions
- **Focus Management** - Clear focus indicators on interactive elements
- **Color Contrast** - WCAG AA compliant color combinations
- **Reduced Motion** - Respects `prefers-reduced-motion` media query
- **Screen Reader Support** - Proper semantic structure for screen readers

---

## 📱 Responsive Design

### Breakpoints

- **Desktop** (>768px) - Full layout with all features
- **Tablet** (481px-768px) - Adjusted layout with responsive grid
- **Mobile** (<480px) - Optimized single-column layout

### Features on Mobile

- Touch-friendly button sizes (minimum 44x44px)
- Optimized form layout
- Readable text sizes
- Smooth scrolling
- Stackable components

---

## 🔒 Security

- **XSS Prevention** - HTML is escaped before rendering
- **Input Validation** - All user inputs are validated
- **No External Dependencies** - Reduces security risks
- **No Sensitive Data** - Only stores task data locally
- **HTTPS Ready** - Safe for deployment on HTTPS servers

---

## 🚀 Future Enhancements

Here are some ideas for extending the application:

### Features
- 📁 **Task Categories/Tags** - Organize tasks by tags
- 🔔 **Notifications** - Browser notifications for due tasks
- 🔄 **Recurring Tasks** - Repeat tasks on a schedule
- 📊 **Statistics Dashboard** - Detailed analytics and charts
- 🎨 **Dark Mode** - Toggle between light and dark themes
- 📤 **Export/Import** - Export to CSV or JSON
- 🌐 **Cloud Sync** - Sync across devices with a backend
- 👥 **Collaboration** - Share tasks with others
- ⏰ **Time Tracking** - Track time spent on tasks
- 🎯 **Goals & Milestones** - Set and track project goals

### Technical
- Convert to React/Vue.js for scalability
- Add a Node.js/Express backend
- Implement database storage (MongoDB, PostgreSQL)
- Create mobile app versions (React Native, Flutter)
- Add unit and integration tests
- Implement CI/CD pipeline
- Deploy to hosting platform (Netlify, Vercel)

---

## 📸 Screenshots

### Main Interface
- Clean header with title and subtitle
- Add task form with priority and date selectors
- Search and filter controls
- Statistics cards showing task counts
- Task list with completed task indicators
- Empty state message when no tasks exist

### Task Items
- Checkbox for completion status
- Task description with strikethrough when completed
- Priority badge with color coding
- Due date display
- Creation date
- Edit and Delete buttons

### Edit Modal
- Modal dialog for editing task details
- Form fields for description, priority, and due date
- Save and Cancel buttons

---

## 🔧 Browser Support

| Browser | Support |
|---------|---------|
| Chrome/Edge | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Opera | ✅ Full Support |
| IE 11 | ⚠️ Limited (use polyfills) |

---

## 📝 Code Standards

The project follows best practices:

- **Clean Code** - Clear, readable variable and function names
- **Modular Structure** - Separate HTML, CSS, and JavaScript
- **Comments** - Important sections are well-documented
- **No Duplicates** - DRY (Don't Repeat Yourself) principle
- **Semantic HTML** - Proper element usage
- **CSS Organization** - Organized with clear sections
- **JavaScript OOP** - Class-based architecture
- **Error Handling** - Try-catch blocks for localStorage operations

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**sharonthecr7-cloud**

- GitHub: [@sharonthecr7-cloud](https://github.com/sharonthecr7-cloud)
- Repository: [todo-list](https://github.com/sharonthecr7-cloud/todo-list)

---

## ❓ FAQ

### Q: Will my tasks be saved if I close the browser?
**A:** Yes! Tasks are automatically saved to localStorage and will be restored when you reopen the application.

### Q: Can I export my tasks?
**A:** Not yet, but this is planned for future versions. You can currently view tasks in the browser's DevTools.

### Q: Is there a server-side version?
**A:** No, this is a client-side only application. A backend version is planned for future releases.

### Q: Can I use this on mobile?
**A:** Yes! The application is fully responsive and works on mobile devices, tablets, and desktops.

### Q: Is my data secure?
**A:** Your data is stored locally on your device using localStorage. It's not sent to any server.

### Q: Can I delete all tasks at once?
**A:** The "Clear Completed" button removes all completed tasks. For more options, you can manually delete tasks one by one.

### Q: How do I report a bug?
**A:** Please open an issue on the GitHub repository with a detailed description of the bug.

---

## 🙏 Support

If you find this project helpful, please:
- ⭐ Star the repository
- 🐛 Report bugs
- 💡 Suggest features
- 🤝 Contribute improvements

---

## 📞 Contact

For questions or suggestions, feel free to open an issue or contact the author.

---

**Happy task managing! 🎯✨**

Last updated: August 31, 2026
