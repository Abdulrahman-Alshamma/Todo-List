        // State
        let tasks = [];

        // DOM Elements
        const taskInput = document.getElementById('taskInput');
        const addButton = document.getElementById('addButton');
        const taskList = document.getElementById('taskList');
        const stats = document.getElementById('stats');
        const footer = document.getElementById('footer');
        const footerText = document.getElementById('footerText');

        // Load tasks from localStorage
        function loadTasks() {
            const saved = localStorage.getItem('todoflow-tasks');
            if (saved) {
                tasks = JSON.parse(saved);
                renderTasks();
            }
        }

        // Save tasks to localStorage
        function saveTasks() {
            localStorage.setItem('todoflow-tasks', JSON.stringify(tasks));
        }

        // Add new task
        function addTask() {
            const text = taskInput.value.trim();
            if (!text) return;

            const task = {
                id: Date.now().toString(),
                text: text,
                completed: false,
                createdAt: Date.now()
            };

            tasks.unshift(task);
            saveTasks();
            renderTasks();
            taskInput.value = '';
            taskInput.focus();
        }

        // Toggle task completion
        function toggleTask(id) {
            tasks = tasks.map(task => 
                task.id === id ? { ...task, completed: !task.completed } : task
            );
            saveTasks();
            renderTasks();
        }

        // Delete task
        function deleteTask(id) {
            const taskElement = document.querySelector(`[data-id="${id}"]`);
            if (taskElement) {
                taskElement.classList.add('removing');
                setTimeout(() => {
                    tasks = tasks.filter(task => task.id !== id);
                    saveTasks();
                    renderTasks();
                }, 300);
            }
        }
        //Update stats
        function updateStats() {
            const completed = tasks.filter(t => t.completed).length;
            const total = tasks.length;
            stats.textContent = `${completed} of ${total} tasks completed`;

            if (total > 0) {
                footer.style.display = 'block';
                if (completed === total) {
                    footerText.textContent = '🎉 All tasks completed!';
                } else {
                    const remaining = total - completed;
                    footerText.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
                }
            } else {
                footer.style.display = 'none';
            }
        }

        // Render all tasks
        function renderTasks() {
            if (tasks.length === 0) {
                taskList.innerHTML = `
                    <div class="empty-state">
                        <p>No tasks yet. Add one above!</p>
                    </div>
                `;
            } else {
                taskList.innerHTML = tasks.map(task => `
                    <div class="task-item" data-id="${task.id}">
                        <div class="checkbox ${task.completed ? 'completed' : ''}" onclick="toggleTask('${task.id}')">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <span class="task-text ${task.completed ? 'completed' : ''}">${escapeHtml(task.text)}</span>
                        <button class="delete-button" onclick="deleteTask('${task.id}')" title="Delete task">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                `).join('');
            }
            updateStats();
        }

        // Escape HTML to prevent XSS
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        // Event listeners
        addButton.addEventListener('click', addTask);
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addTask();
        });

        // Initialize
        loadTasks();