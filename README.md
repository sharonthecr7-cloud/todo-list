# To-Do List Application

A complete, feature-rich To-Do List application built with Python. This console-based application allows users to efficiently manage their daily tasks with a simple, user-friendly interface.

## Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with optional priority and due date
- ✅ **View Tasks** - Display all, pending, or completed tasks
- ✅ **Mark Complete** - Mark tasks as completed or pending
- ✅ **Edit Tasks** - Update task descriptions and details
- ✅ **Delete Tasks** - Remove tasks from the list
- ✅ **Search Tasks** - Find tasks by keyword
- ✅ **Filter by Status** - View tasks filtered by status (All, Pending, Completed)
- ✅ **Priority Levels** - Assign High, Medium, or Low priority to tasks
- ✅ **Due Dates** - Set and track due dates for tasks
- ✅ **Statistics** - View total, completed, and pending task counts
- ✅ **Persistent Storage** - Tasks are saved automatically and persist between sessions
- ✅ **Input Validation** - Prevents empty tasks and validates all user input
- ✅ **Error Handling** - Graceful error messages for invalid operations

## Project Structure

```
todo-list/
├── README.md                 # Project documentation
├── requirements.txt          # Python dependencies (minimal)
├── src/
│   ├── main.py              # Entry point of the application
│   ├── task_manager.py      # Core task management logic
│   ├── storage.py           # Data persistence layer
│   └── utils.py             # Utility functions
└── data/
    └── tasks.json           # Task data storage (auto-created)
```

## Installation & Setup

### Requirements
- Python 3.7 or higher
- No external dependencies required (uses only Python standard library)

### Steps

1. **Clone or navigate to the repository:**
   ```bash
   cd todo-list
   ```

2. **Ensure Python 3.7+ is installed:**
   ```bash
   python --version
   ```

3. **Run the application:**
   ```bash
   python src/main.py
   ```

   Or if you're on Linux/Mac:
   ```bash
   python3 src/main.py
   ```

## How to Use

### Main Menu
When you run the application, you'll see a menu with the following options:

```
======================================
        TO-DO LIST APPLICATION
======================================
1. Add a new task
2. View all tasks
3. View pending tasks
4. View completed tasks
5. Mark task as completed
6. Mark task as pending
7. Edit a task
8. Delete a task
9. Search for a task
10. View statistics
11. Exit
======================================
```

### Example Workflow

#### 1. Adding a Task
```
Enter your choice: 1
Enter task description: Buy groceries
Add priority? (y/n): y
Enter priority (high/medium/low): high
Add due date? (y/n): y
Enter due date (YYYY-MM-DD): 2026-09-05
✓ Task added successfully!
```

#### 2. Viewing Tasks
```
Enter your choice: 2

All Tasks:
┌─────────┬──────────────────┬───────────┬─────────────┬────────────┐
│ Task ID │ Description      │ Status    │ Priority    │ Due Date   │
├─────────┼──────────────────┼───────────┼─────────────┼────────────┤
│ 1       │ Buy groceries    │ Pending   │ High        │ 2026-09-05 │
│ 2       │ Complete project │ Completed │ High        │ 2026-09-01 │
└─────────┴──────────────────┴───────────┴─────────────┴────────────┘
```

#### 3. Marking a Task Complete
```
Enter your choice: 5
Enter task ID to mark as completed: 1
✓ Task marked as completed!
```

#### 4. Searching Tasks
```
Enter your choice: 9
Enter search keyword: groceries
┌─────────┬──────────────────┬───────────┬─────────────┬────────────┐
│ Task ID │ Description      │ Status    │ Priority    │ Due Date   │
├─────────┼──────────────────┼───────────┼─────────────┼────────────┤
│ 1       │ Buy groceries    │ Completed │ High        │ 2026-09-05 │
└─────────┴──────────────────┴───────────┴─────────────┴────────────┘
```

#### 5. Viewing Statistics
```
Enter your choice: 10

=== STATISTICS ===
Total Tasks: 2
Completed Tasks: 1
Pending Tasks: 1
Completion Rate: 50.00%
```

## Technical Details

### Main Components

#### 1. `task_manager.py` - Task Management Logic
- `TaskManager` class: Core business logic
- Methods for CRUD operations (Create, Read, Update, Delete)
- Task filtering and searching functionality
- Statistics calculation

#### 2. `storage.py` - Data Persistence
- `StorageManager` class: Handles file I/O
- JSON-based storage for portability
- Automatic data validation on load
- Creates data directory if it doesn't exist

#### 3. `utils.py` - Utility Functions
- `validate_date()`: Validates date format (YYYY-MM-DD)
- `validate_priority()`: Validates priority levels
- `format_table()`: Formats task output in readable table
- `get_yes_no()`: User input validation for yes/no questions

#### 4. `main.py` - Application Entry Point
- Menu-driven interface
- User input handling and validation
- Application flow control

### Data Structure

Each task is stored as a dictionary:
```python
{
    "id": 1,
    "description": "Buy groceries",
    "status": "pending",      # "pending" or "completed"
    "priority": "high",       # "high", "medium", or "low"
    "due_date": "2026-09-05", # Format: YYYY-MM-DD or "No date"
    "created_at": "2026-08-31T10:30:00"
}
```

### File Storage

Tasks are automatically saved to `data/tasks.json` in JSON format:
```json
{
  "tasks": [
    {
      "id": 1,
      "description": "Buy groceries",
      "status": "pending",
      "priority": "high",
      "due_date": "2026-09-05",
      "created_at": "2026-08-31T10:30:00"
    }
  ],
  "next_id": 2
}
```

## Input Validation

The application validates:
- ✓ Empty task descriptions (prevents empty tasks)
- ✓ Priority levels (only accepts high/medium/low)
- ✓ Date format (requires YYYY-MM-DD format)
- ✓ Task IDs (ensures valid, existing task IDs)
- ✓ Status values (only pending or completed)
- ✓ User menu choices (1-11 only)

## Error Handling

The application handles:
- File not found errors gracefully
- JSON parsing errors with recovery
- Invalid user input with helpful messages
- Missing or corrupted data files
- Attempt to perform operations on non-existent tasks

## Best Practices Implemented

- **Clean Code**: Well-organized functions with clear responsibilities
- **Separation of Concerns**: Logic, storage, and UI are separate
- **DRY Principle**: Reusable utility functions
- **Type Hints**: Function parameters and returns are documented
- **Error Handling**: Try-except blocks for robust error management
- **Comments**: Important sections are well-documented
- **No External Dependencies**: Uses only Python standard library
- **Beginner-Friendly**: Clear variable names and comments

## Running the Application

### Basic Run
```bash
python src/main.py
```

### Example Session Output
```
======================================
        TO-DO LIST APPLICATION
======================================

Welcome to your To-Do List Manager!
Your tasks are automatically saved.

1. Add a new task
2. View all tasks
3. View pending tasks
4. View completed tasks
5. Mark task as completed
6. Mark task as pending
7. Edit a task
8. Delete a task
9. Search for a task
10. View statistics
11. Exit
======================================

Enter your choice: 2

All Tasks:
┌─────────┬──────────────────────┬───────────┬─────────────┬────────────┐
│ Task ID │ Description          │ Status    │ Priority    │ Due Date   │
├─────────┼──────────────────────┼───────────┼─────────────┼────────────┤
│ 1       │ Buy groceries        │ Pending   │ High        │ 2026-09-05 │
│ 2       │ Complete assignment  │ Pending   │ Medium      │ 2026-09-03 │
│ 3       │ Call dentist         │ Completed │ Low         │ 2026-09-01 │
└─────────┴──────────────────────┴───────────┴─────────────┴────────────┘

Enter your choice: 10

=== STATISTICS ===
Total Tasks: 3
Completed Tasks: 1
Pending Tasks: 2
Completion Rate: 33.33%

Enter your choice: 11
Thank you for using the To-Do List Application. Goodbye!
```

## Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'src'"
**Solution**: Make sure you're running the application from the root directory using `python src/main.py`

### Issue: "Permission denied" error
**Solution**: Ensure you have write permissions in the current directory for creating/updating the `data/` folder

### Issue: Tasks not saving
**Solution**: Verify that the `data/` directory exists and is writable. The application will create it automatically.

## Future Enhancements (Optional)

- Add task categories/tags
- Implement task reminders
- Add recurring tasks
- Export tasks to CSV/PDF
- Add dark mode for console
- Implement task history
- Add collaborative features
- Create a GUI version with Tkinter

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please open an issue in the GitHub repository.

---

**Happy task managing! 🎯**
