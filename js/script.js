/**
 * To-Do List Application
 * Modern vanilla JavaScript application for task management
 * Features: Create, edit, delete, filter, search, and persist tasks using localStorage
 */

// ========================================
// Task Manager Class
// ========================================

class TaskManager {
    constructor() {
        this.tasks = [];
        this.editingTaskId = null;
        this.STORAGE_KEY = 'todoListTasks';
        this.init();
    }

    /**
     * Initialize the task manager
     */
    init() {
        this.loadTasks();
        this.setupEventListeners();
        this.render();
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Add task form
        const addTaskForm = document.getElementById('addTaskForm');
        addTaskForm.addEventListener('submit', (e) => this.handleAddTask(e));

        // Search
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', () => this.render());

        // Filters
        const statusFilter = document.getElementById('statusFilter');
        const priorityFilter = document.getElementById('priorityFilter');
        const sortSelect = document.getElementById('sortSelect');

        statusFilter.addEventListener('change', () => this.render());
        priorityFilter.addEventListener('change', () => this.render());
        sortSelect.addEventListener('change', () => this.render());

        // Clear completed button
        const clearCompletedBtn = document.getElementById('clearCompletedBtn');
        clearCompletedBtn.addEventListener('click', () => this.handleClearCompleted());

        // Modal events
        const closeModal = document.getElementById('closeModal');
        const editForm = document.getElementById('editForm');
        const cancelEdit = document.getElementById('cancelEdit');
        const modal = document.getElementById('editModal');

        closeModal.addEventListener('click', () => this.closeModal());
        cancelEdit.addEventListener('click', () => this.closeModal());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeModal();
        });
        editForm.addEventListener('submit', (e) => this.handleEditTask(e));
    }

    /**
     * Handle adding a new task
     */
    handleAddTask(e) {
        e.preventDefault();

        const taskInput = document.getElementById('taskInput');
        const prioritySelect = document.getElementById('prioritySelect');
        const dueDateInput = document.getElementById('dueDateInput');
        const errorMessage = document.getElementById('errorMessage');

        const description = taskInput.value.trim();
        const priority = prioritySelect.value;
        const dueDate = dueDateInput.value;

        // Validate
        if (!description) {
            errorMessage.textContent = '❌ Please enter a task description';
            errorMessage.classList.add('show');
            setTimeout(() => {
                errorMessage.classList.remove('show');
            }, 3000);
            return;
        }

        errorMessage.classList.remove('show');

        // Create task
        const task = {
            id: Date.now(),
            description,
            priority,
            dueDate: dueDate || null,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveTasks();
        this.render();

        // Reset form
        taskInput.value = '';
        prioritySelect.value = 'medium';
        dueDateInput.value = '';
        taskInput.focus();
    }

    /**
     * Handle editing a task
     */
    handleEditTask(e) {
        e.preventDefault();

        const editTaskInput = document.getElementById('editTaskInput');
        const editPrioritySelect = document.getElementById('editPrioritySelect');
        const editDueDateInput = document.getElementById('editDueDateInput');

        const task = this.tasks.find(t => t.id === this.editingTaskId);
        if (!task) return;

        task.description = editTaskInput.value.trim();
        task.priority = editPrioritySelect.value;
        task.dueDate = editDueDateInput.value || null;

        this.saveTasks();
        this.render();
        this.closeModal();
    }

    /**
     * Open edit modal for a task
     */
    openEditModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.editingTaskId = taskId;

        document.getElementById('editTaskInput').value = task.description;
        document.getElementById('editPrioritySelect').value = task.priority;
        document.getElementById('editDueDateInput').value = task.dueDate || '';

        document.getElementById('editModal').classList.add('show');
        document.getElementById('editTaskInput').focus();
    }

    /**
     * Close edit modal
     */
    closeModal() {
        document.getElementById('editModal').classList.remove('show');
        this.editingTaskId = null;
    }

    /**
     * Toggle task completion status
     */
    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    /**
     * Delete a task
     */
    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.saveTasks();
            this.render();
        }
    }

    /**
     * Handle clear completed tasks
     */
    handleClearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        if (completedCount === 0) {
            alert('No completed tasks to clear!');
            return;
        }

        if (confirm(`Are you sure you want to delete ${completedCount} completed task(s)?`)) {
            this.tasks = this.tasks.filter(t => !t.completed);
            this.saveTasks();
            this.render();
        }
    }

    /**
     * Get filtered and sorted tasks
     */
    getFilteredTasks() {
        const searchInput = document.getElementById('searchInput').value.toLowerCase();
        const statusFilter = document.getElementById('statusFilter').value;
        const priorityFilter = document.getElementById('priorityFilter').value;
        const sortSelect = document.getElementById('sortSelect').value;

        let filtered = this.tasks;

        // Search filter
        if (searchInput) {
            filtered = filtered.filter(task =>
                task.description.toLowerCase().includes(searchInput)
            );
        }

        // Status filter
        if (statusFilter === 'active') {
            filtered = filtered.filter(task => !task.completed);
        } else if (statusFilter === 'completed') {
            filtered = filtered.filter(task => task.completed);
        }

        // Priority filter
        if (priorityFilter !== 'all') {
            filtered = filtered.filter(task => task.priority === priorityFilter);
        }

        // Sort
        filtered.sort((a, b) => {
            if (sortSelect === 'newest') {
                return new Date(b.createdAt) - new Date(a.createdAt);
            } else if (sortSelect === 'oldest') {
                return new Date(a.createdAt) - new Date(b.createdAt);
            } else if (sortSelect === 'duedate') {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            } else if (sortSelect === 'priority') {
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return 0;
        });

        return filtered;
    }

    /**
     * Update statistics
     */
    updateStatistics() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const active = total - completed;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('activeTasks').textContent = active;
    }

    /**
     * Format date for display
     */
    formatDate(dateString) {
        if (!dateString) return '';
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    /**
     * Format creation date
     */
    formatCreatedDate(isoString) {
        const date = new Date(isoString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        }
        return this.formatDate(isoString);
    }

    /**
     * Get priority emoji
     */
    getPriorityEmoji(priority) {
        const emojis = {
            high: '🔴',
            medium: '🟡',
            low: '🟢'
        };
        return emojis[priority] || '🟡';
    }

    /**
     * Render tasks
     */
    render() {
        const tasksList = document.getElementById('tasksList');
        const emptyState = document.getElementById('emptyState');
        const filteredTasks = this.getFilteredTasks();

        // Update statistics
        this.updateStatistics();

        // Handle empty state
        if (this.tasks.length === 0) {
            emptyState.classList.remove('hidden');
            tasksList.innerHTML = '';
            return;
        }

        emptyState.classList.add('hidden');

        if (filteredTasks.length === 0) {
            tasksList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state__icon">🔍</div>
                    <p class="empty-state__message">No tasks match your search or filters.</p>
                </div>
            `;
            return;
        }

        // Render tasks
        tasksList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');

        // Add event listeners to task elements
        filteredTasks.forEach(task => {
            const checkbox = document.getElementById(`checkbox-${task.id}`);
            const editBtn = document.getElementById(`edit-${task.id}`);
            const deleteBtn = document.getElementById(`delete-${task.id}`);

            if (checkbox) {
                checkbox.addEventListener('change', () => this.toggleTask(task.id));
            }
            if (editBtn) {
                editBtn.addEventListener('click', () => this.openEditModal(task.id));
            }
            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => this.deleteTask(task.id));
            }
        });
    }

    /**
     * Create HTML for a task
     */
    createTaskHTML(task) {
        const completedClass = task.completed ? 'completed' : '';
        const dueDateText = task.dueDate ? `📅 ${this.formatDate(task.dueDate)}` : '';
        const createdText = `Created: ${this.formatCreatedDate(task.createdAt)}`;

        return `
            <div class="task-item ${completedClass}">
                <input 
                    type="checkbox" 
                    id="checkbox-${task.id}" 
                    class="task-checkbox"
                    ${task.completed ? 'checked' : ''}
                    aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
                >
                <div class="task-content">
                    <div class="task-content__title">${this.escapeHTML(task.description)}</div>
                    <div class="task-meta">
                        <span class="task-priority ${task.priority}">
                            ${this.getPriorityEmoji(task.priority)} ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>
                        ${dueDateText ? `<span class="task-date">${dueDateText}</span>` : ''}
                        <span class="task-created">${createdText}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <button 
                        id="edit-${task.id}" 
                        class="task-btn" 
                        aria-label="Edit task"
                    >
                        ✏️ Edit
                    </button>
                    <button 
                        id="delete-${task.id}" 
                        class="task-btn delete" 
                        aria-label="Delete task"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHTML(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    /**
     * Save tasks to localStorage
     */
    saveTasks() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
            alert('Failed to save tasks. Your changes may not persist.');
        }
    }

    /**
     * Load tasks from localStorage
     */
    loadTasks() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                // Validate loaded data
                if (Array.isArray(parsed)) {
                    this.tasks = parsed.filter(task =>
                        task.id && task.description && task.priority && typeof task.completed === 'boolean'
                    );
                } else {
                    this.tasks = [];
                }
            }
        } catch (error) {
            console.error('Error loading tasks:', error);
            this.tasks = [];
        }
    }
}

// ========================================
// Initialize App
// ========================================

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new TaskManager();
    });
} else {
    new TaskManager();
}
