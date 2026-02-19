// Sélecteurs
        const taskForm = document.getElementById('task-form');
        const taskInput = document.getElementById('task-input');
        const addButton = document.getElementById('add-button');
        const emptyState = document.querySelector('.empty-state');
        const taskListContainer = document.querySelector('.task-list-container');
        const taskList = document.getElementById('task-list');
        const counter = document.getElementById('counter');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const clearCompletedBtn = document.getElementById('clear-completed-btn');

        // État de l'application
        let tasks = [];
        let currentFilter = 'all';
        let taskIdCounter = 0;

        // Fonction pour générer un ID unique
        function generateTaskId() {
            return `task-${Date.now()}-${taskIdCounter++}`;
        }

        // Fonction pour mettre à jour le compteur
        function updateCounter() {
            const activeTasks = tasks.filter(task => !task.completed).length;
            counter.textContent = activeTasks;
        }

        // Fonction pour afficher/masquer l'état vide
        function toggleEmptyState() {
            if (tasks.length === 0) {
                emptyState.style.display = 'block';
                taskListContainer.style.display = 'none';
            } else {
                emptyState.style.display = 'none';
                taskListContainer.style.display = 'block';
            }
        }

        // Fonction pour créer un élément de tâche
        function createTaskElement(task) {
            const taskItem = document.createElement('div');
            taskItem.className = 'task-item';
            taskItem.dataset.testid = 'task-item';
            taskItem.dataset.taskId = task.id;
            
            const checkboxContainer = document.createElement('div');
            checkboxContainer.className = 'task-checkbox-container';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';
            checkbox.checked = task.completed;
            checkbox.dataset.testid = 'task-checkbox';
            checkbox.id = task.id;
            
            const label = document.createElement('label');
            label.className = 'task-label';
            label.textContent = task.text;
            label.htmlFor = task.id;
            label.dataset.testid = 'task-label';
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Supprimer';
            deleteBtn.dataset.testid = 'delete-button';
            
            checkboxContainer.appendChild(checkbox);
            checkboxContainer.appendChild(label);
            taskItem.appendChild(checkboxContainer);
            taskItem.appendChild(deleteBtn);
            
            // Événement checkbox
            checkbox.addEventListener('change', () => {
                task.completed = checkbox.checked;
                updateCounter();
                applyFilter();
            });
            
            // Événement delete
            deleteBtn.addEventListener('click', () => {
                deleteTask(task.id, taskItem);
            });
            
            return taskItem;
        }

        // Fonction pour ajouter une tâche
        function addTask(text) {
            if (text.trim() === '') {
                alert('⚠️ Veuillez entrer une tâche !');
                  return;
            }
            
            const task = {
                id: generateTaskId(),
                text: text.trim(),
                completed: false
            };
            
            tasks.push(task);
            renderTasks();
            updateCounter();
            toggleEmptyState();
            taskInput.value = '';
            taskInput.focus();
        }

        // Fonction pour supprimer une tâche
        function deleteTask(taskId, taskElement) {
            taskElement.style.animation = 'slideOut 0.3s ease-out';
            
            setTimeout(() => {
                tasks = tasks.filter(task => task.id !== taskId);
                renderTasks();
                updateCounter();
                toggleEmptyState();
            }, 300);
        }

        // Fonction pour filtrer les tâches
        function applyFilter() {
            const taskItems = document.querySelectorAll('.task-item');
            
            taskItems.forEach(item => {
                const taskId = item.dataset.taskId;
                const task = tasks.find(t => t.id === taskId);
                
                if (!task) return;
                
                if (currentFilter === 'all') {
                    item.style.display = 'flex';
                } else if (currentFilter === 'active') {
                    item.style.display = task.completed ? 'none' : 'flex';
                } else if (currentFilter === 'completed') {
                    item.style.display = task.completed ? 'flex' : 'none';
                }
            });
        }

        // Fonction pour afficher toutes les tâches
        function renderTasks() {
            taskList.innerHTML = '';
            tasks.forEach(task => {
                const taskElement = createTaskElement(task);
                taskList.appendChild(taskElement);
            });
            applyFilter();
        }

        // Événement formulaire
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addTask(taskInput.value);
        });

        // Événements filtres
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                currentFilter = button.dataset.filter;
                
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                applyFilter();
            });
        });

        // Événement effacer les complétées
        clearCompletedBtn.addEventListener('click', () => {
            const completedTasks = tasks.filter(task => task.completed);
            
            if (completedTasks.length === 0) {
                alert('ℹ️ Aucune tâche complétée à effacer !');
                return;
            }
            
            const taskItems = document.querySelectorAll('.task-item');
            taskItems.forEach(item => {
                const taskId = item.dataset.taskId;
                const task = tasks.find(t => t.id === taskId);
                
                if (task && task.completed) {
                    item.style.animation = 'slideOut 0.3s ease-out';
                }
            });
            
            setTimeout(() => {
                tasks = tasks.filter(task => !task.completed);
                renderTasks();
                updateCounter();
                toggleEmptyState();
            }, 300);
        });

        // Initialisation
        toggleEmptyState();
        updateCounter();
    