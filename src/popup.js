// ===== Todo List Chrome Extension - Material Design JavaScript =====

// ===== Application State and Configuration =====
const CONFIG = {
  MAX_TASK_LENGTH: 200,
  TASK_RETENTION_DAYS: 5,
  STORAGE_KEY: 'todoExtensionData',
  ANIMATION_DURATION: 200,
  DEBOUNCE_DELAY: 300
};

// ===== Application State =====
let appState = {
  tasks: [],
  settings: {
    theme: 'light',
    language: 'en',
    lastCleanup: null
  },
  editingTaskId: null,
  isInitialized: false,
  draggedElement: null,
  draggedIndex: null
};

// ===== DOM Element References =====
const elements = {
  app: document.getElementById('app'),
  taskForm: document.getElementById('taskForm'),
  taskInput: document.getElementById('taskInput'),
  addTaskBtn: document.getElementById('addTaskBtn'),
  taskList: document.getElementById('taskList'),
  emptyState: document.getElementById('emptyState'),
  charCount: document.getElementById('charCount'),
  taskCounter: document.getElementById('taskCounter'),
  activeCount: document.getElementById('activeCount'),
  themeToggle: document.getElementById('themeToggle'),
  clearCompletedBtn: document.getElementById('clearCompletedBtn'),
  clearAllBtn: document.getElementById('clearAllBtn'),
  taskNotification: document.getElementById('taskNotification'),
  statusMessage: document.getElementById('statusMessage'),
  langToggle: document.getElementById('langToggle')
};

// ===== Utility Functions =====

/**
 * Generate a unique ID for tasks
 * @returns {string} Unique identifier
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Get current language from settings or browser
 * @returns {string} Current language code ('en' or 'zh')
 */
function getCurrentLanguage() {
  if (appState.settings?.language) {
    return appState.settings.language;
  }
  return (navigator.language && navigator.language.startsWith('zh')) ? 'zh' : 'en';
}

/**
 * Format timestamp for display
 * @param {string} timestamp - ISO timestamp
 * @returns {string} Formatted timestamp
 */
function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  const lang = getCurrentLanguage();

  if (diffMins < 1) return t('justNow', lang);
  if (diffMins < 60) return t('minutesAgo', lang, { count: diffMins });
  if (diffHours < 24) return t('hoursAgo', lang, { count: diffHours });
  if (diffDays < 7) return t('daysAgo', lang, { count: diffDays });
  
  return date.toLocaleDateString();
}

/**
 * Debounce function to limit how often a function can be called
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Show status message to user
 * @param {string} message - Message to show
 */
function showStatusMessage(messageKey, params = {}) {
  const lang = getCurrentLanguage();
  const message = t(messageKey, lang, params);
  elements.statusMessage.textContent = message;
  setTimeout(() => {
    elements.statusMessage.textContent = '';
  }, 3000);
}

/**
 * Announce message to screen readers
 * @param {string} message - Message to announce
 */
function announceToScreenReader(message) {
  elements.taskNotification.textContent = message;
  setTimeout(() => {
    elements.taskNotification.textContent = '';
  }, 1000);
}

// ===== Data Management Functions =====

/**
 * Load application state from Chrome storage
 * @returns {Promise<void>}
 */
async function loadState() {
  try {
    const result = await chrome.storage.local.get(CONFIG.STORAGE_KEY);
    const data = result[CONFIG.STORAGE_KEY];
    
    if (data) {
      appState.tasks = data.tasks || [];
      appState.settings = data.settings || { theme: 'light', language: 'en', lastCleanup: null };
    }
    
    // Apply theme
    applyTheme(appState.settings.theme);
    
    // Perform cleanup if needed
    await performCleanup();
    
    appState.isInitialized = true;
  } catch (error) {
        appState.isInitialized = true;
  }
}

/**
 * Save application state to Chrome storage
 * @returns {Promise<void>}
 */
async function saveState() {
  try {
    const dataToSave = {
      tasks: appState.tasks,
      settings: appState.settings,
      version: '1.0.0'
    };
    
    await chrome.storage.local.set({
      [CONFIG.STORAGE_KEY]: dataToSave
    });
  } catch (error) {
        showStatusMessage('Error saving data');
  }
}

/**
 * Apply theme to the application
 * @param {string} theme - Theme to apply ('light' or 'dark')
 */
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark-theme');
    document.documentElement.classList.remove('light-theme');
  } else {
    document.documentElement.classList.add('light-theme');
    document.documentElement.classList.remove('dark-theme');
  }
  appState.settings.theme = theme;
}

// ===== Task Management Functions =====

/**
 * Add a new task
 * @param {string} text - Task text
 * @returns {Promise<void>}
 */
async function addTask(text) {
  const trimmedText = text.trim();
  if (!trimmedText) return;

  const newTask = {
    id: generateId(),
    text: trimmedText,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  appState.tasks.unshift(newTask);
  await saveState();
  renderTasks();
  updateTaskCounter();
  
  const lang = getCurrentLanguage();
  announceToScreenReader(t('taskAdded', lang) + ': ' + trimmedText);
  showStatusMessage('taskAdded');
}

/**
 * Toggle task completion status
 * @param {string} taskId - Task ID
 * @returns {Promise<void>}
 */
async function toggleTask(taskId) {
  const task = appState.tasks.find(t => t.id === taskId);
  if (!task) return;

  task.completed = !task.completed;
  task.updatedAt = new Date().toISOString();
  
  await saveState();
  renderTasks();
  updateTaskCounter();
  
  const lang = getCurrentLanguage();
  const status = task.completed ? 'taskCompleted' : 'taskIncomplete';
  announceToScreenReader(t(status, lang) + ': ' + task.text);
  showStatusMessage(status);
}

/**
 * Delete a task
 * @param {string} taskId - Task ID
 * @returns {Promise<void>}
 */
async function deleteTask(taskId) {
  const taskIndex = appState.tasks.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return;

  const task = appState.tasks[taskIndex];
  
  // Remove task permanently
  appState.tasks.splice(taskIndex, 1);
  
  await saveState();
  renderTasks();
  updateTaskCounter();
  
  const lang = getCurrentLanguage();
  announceToScreenReader(t('taskDeleted', lang) + ': ' + task.text);
  showStatusMessage('taskDeleted');
}


/**
 * Clear completed tasks
 * @returns {Promise<void>}
 */
async function clearCompletedTasks() {
  if (!appState.tasks || !Array.isArray(appState.tasks)) {
    showStatusMessage('noCompletedTasks');
    return;
  }
  
  const completedCount = appState.tasks.filter(t => t.completed).length;
  if (completedCount === 0) {
    showStatusMessage('noCompletedTasks');
    return;
  }

  const lang = getCurrentLanguage();
  if (!confirm(t('confirmClearCompleted', lang, { count: completedCount }))) {
    return;
  }

  appState.tasks = appState.tasks.filter(t => !t.completed);
  await saveState();
  renderTasks();
  updateTaskCounter();
  
  announceToScreenReader(t('completedTasksCleared', lang, { count: completedCount }));
  showStatusMessage('completedTasksCleared', { count: completedCount });
}

/**
 * Clear all tasks
 * @returns {Promise<void>}
 */
async function clearAllTasks() {
  if (!appState.tasks || !Array.isArray(appState.tasks) || appState.tasks.length === 0) {
    showStatusMessage('noTasksToClear');
    return;
  }

  const lang = getCurrentLanguage();
  if (!confirm(t('confirmClearAll', lang, { count: appState.tasks.length }))) {
    return;
  }

  appState.tasks = [];
  await saveState();
  renderTasks();
  updateTaskCounter();
  
  announceToScreenReader(t('allTasksCleared', lang));
  showStatusMessage('allTasksCleared');
}

/**
 * Edit a task
 * @param {string} taskId - Task ID
 * @param {string} newText - New task text
 * @returns {Promise<void>}
 */
async function editTask(taskId, newText) {
  const task = appState.tasks.find(t => t.id === taskId);
  if (!task) return;

  const trimmedText = newText.trim();
  if (!trimmedText) return;

  task.text = trimmedText;
  task.updatedAt = new Date().toISOString();
  await saveState();
  renderTasks();
  
  const lang = getCurrentLanguage();
  announceToScreenReader(t('taskUpdated', lang) + ': ' + trimmedText);
  showStatusMessage('taskUpdated');
}

/**
 * Perform cleanup of old tasks and deleted tasks
 * @returns {Promise<void>}
 */
async function performCleanup() {
  const now = new Date();
  const cutoffDate = new Date(now.getTime() - CONFIG.TASK_RETENTION_DAYS * 24 * 60 * 60 * 1000);
  
  // Clean up old tasks
  if (!appState.tasks || !Array.isArray(appState.tasks)) {
    appState.tasks = [];
    return;
  }
  
  const initialTaskCount = appState.tasks.length;
  appState.tasks = appState.tasks.filter(task => {
    const taskDate = new Date(task.createdAt);
    return taskDate > cutoffDate;
  });
  
  // Update last cleanup timestamp
  appState.settings.lastCleanup = now.toISOString();
  
  if (appState.tasks.length !== initialTaskCount) {
    await saveState();
    showStatusMessage(`Cleaned up ${initialTaskCount - appState.tasks.length} old tasks`);
  }
}

// ===== UI Rendering Functions =====

/**
 * Render all tasks in the UI
 */
function renderTasks() {
  // Clear existing tasks
  const existingTasks = elements.taskList.querySelectorAll('.md-list-item');
  existingTasks.forEach(task => task.remove());

  if (!appState.tasks || !Array.isArray(appState.tasks) || appState.tasks.length === 0) {
    elements.emptyState.style.display = 'flex';
    elements.taskList.classList.add('empty');
    return;
  }

  elements.emptyState.style.display = 'none';
  elements.taskList.classList.remove('empty');

  // Render tasks
  appState.tasks.forEach(task => {
    const taskElement = createTaskElement(task);
    elements.taskList.appendChild(taskElement);
  });
}

/**
 * Create a Material Design list item element for a task
 * @param {Object} task - Task object
 * @returns {HTMLElement} Task element
 */
function createTaskElement(task) {
  const taskElement = document.createElement('div');
  taskElement.className = `md-list-item ${task.completed ? 'completed' : ''}`;
  taskElement.setAttribute('role', 'listitem');
  taskElement.setAttribute('data-task-id', task.id);
  taskElement.draggable = true;

  taskElement.innerHTML = `
    <div class="md-list-item__leading">
      <div class="md-list-item__checkbox ${task.completed ? 'checked' : ''}" 
           role="checkbox" 
           aria-checked="${task.completed}"
           tabindex="0"
           title="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}"></div>
    </div>
    <div class="md-list-item__content">
      <div class="md-list-item__headline" 
           role="button" 
           tabindex="0" 
           aria-label="Task: ${task.text}">${task.text}</div>
      <div class="task-item__timestamp">${formatTimestamp(task.createdAt)}</div>
    </div>
    <div class="md-list-item__trailing">
      <button class="task-item__edit-btn" 
              aria-label="Edit task: ${task.text}"
              title="Edit task">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
      </button>
      <button class="task-item__delete-btn" 
              aria-label="Delete task: ${task.text}"
              title="Delete task">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  `;

  // Add event listeners
  const checkbox = taskElement.querySelector('.md-list-item__checkbox');
  const text = taskElement.querySelector('.md-list-item__headline');
  const editBtn = taskElement.querySelector('.task-item__edit-btn');
  const deleteBtn = taskElement.querySelector('.task-item__delete-btn');

  checkbox.addEventListener('click', () => toggleTask(task.id));
  checkbox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTask(task.id);
    }
  });

  text.addEventListener('click', () => startEditing(task.id, task.text));
  text.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      startEditing(task.id, task.text);
    }
  });

  editBtn.addEventListener('click', () => {
    // If there's a task currently being edited, cancel editing first
    if (appState.editingTaskId && appState.editingTaskId !== task.id) {
      cancelEditing();
    }
    startEditing(task.id, task.text);
  });
  deleteBtn.addEventListener('click', () => deleteTask(task.id));

  // Prevent button actions during drag
  editBtn.addEventListener('dragstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  
  deleteBtn.addEventListener('dragstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  // Prevent text selection during drag
  text.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  // Add drag and drop event listeners
  taskElement.addEventListener('dragstart', handleDragStart);
  taskElement.addEventListener('dragend', handleDragEnd);
  taskElement.addEventListener('dragover', handleDragOver);
  taskElement.addEventListener('drop', handleDrop);
  taskElement.addEventListener('dragenter', handleDragEnter);
  taskElement.addEventListener('dragleave', handleDragLeave);

  return taskElement;
}


/**
 * Start editing a task
 * @param {string} taskId - Task ID
 * @param {string} currentText - Current task text
 */
function startEditing(taskId, currentText) {
  // If clicking the same task that's being edited, just focus the input
  if (appState.editingTaskId === taskId) {
    const existingInput = document.querySelector('.task-item__edit-input');
    if (existingInput) {
      existingInput.focus();
      existingInput.select();
    }
    return;
  }

  // If editing a different task, save the current edit first
  if (appState.editingTaskId) {
    const existingInput = document.querySelector('.task-item__edit-input');
    if (existingInput) {
      const currentEditingTaskId = appState.editingTaskId;
      const currentEditingTask = appState.tasks.find(t => t.id === currentEditingTaskId);
      if (currentEditingTask) {
        const newText = existingInput.value.trim();
        if (newText && newText !== currentEditingTask.text) {
          // Save the current edit
          editTask(currentEditingTaskId, newText);
        }
      }
    }
  }

  appState.editingTaskId = taskId;
  const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
  if (!taskElement) return;

  const contentElement = taskElement.querySelector('.md-list-item__content');
  
  contentElement.innerHTML = `
    <input type="text" 
           class="task-item__edit-input" 
           value="${currentText.replace(/"/g, '&quot;')}" 
           maxlength="${CONFIG.MAX_TASK_LENGTH}"
           aria-label="Edit task">
  `;

  const inputElement = contentElement.querySelector('.task-item__edit-input');
  inputElement.focus();
  inputElement.select();

  // Re-attach delete button event listener after DOM change
  const deleteBtn = taskElement.querySelector('.task-item__delete-btn');
  if (deleteBtn) {
    // Remove existing event listeners by cloning and replacing
    const newDeleteBtn = deleteBtn.cloneNode(true);
    deleteBtn.parentNode.replaceChild(newDeleteBtn, deleteBtn);
    // Add new event listener with mousedown event to prevent blur interference
    newDeleteBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Cancel editing first
      appState.editingTaskId = null;
      // Then delete the task
      deleteTask(taskId);
    });
  }

  // Handle edit completion
  const finishEdit = () => {
    // Only finish edit if this is still the active editing task
    if (appState.editingTaskId === taskId) {
      const newText = inputElement.value.trim();
      if (newText && newText !== currentText) {
        editTask(taskId, newText);
      } else {
        cancelEditing();
      }
    }
  };

  // Handle blur event with a flag to prevent multiple saves
  let blurHandled = false;
  inputElement.addEventListener('blur', () => {
    if (!blurHandled) {
      blurHandled = true;
      setTimeout(() => {
        if (appState.editingTaskId === taskId) {
          finishEdit();
        }
      }, 50);
    }
  });
  
  inputElement.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      blurHandled = true;
      finishEdit();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      blurHandled = true;
      cancelEditing();
    }
  });
}

/**
 * Finish the current edit without saving
 */
function finishCurrentEdit() {
  if (!appState.editingTaskId) return;
  
  // Find and save any pending edit
  const existingInput = document.querySelector('.task-item__edit-input');
  if (existingInput) {
    const currentEditingTaskId = appState.editingTaskId;
    const currentEditingTask = appState.tasks.find(t => t.id === currentEditingTaskId);
    if (currentEditingTask) {
      const newText = existingInput.value.trim();
      if (newText && newText !== currentEditingTask.text) {
        // Save the current edit
        editTask(currentEditingTaskId, newText);
      }
    }
  }
  
  appState.editingTaskId = null;
}

/**
 * Cancel editing and restore original view
 */
function cancelEditing() {
  if (!appState.editingTaskId) return;
  
  appState.editingTaskId = null;
  renderTasks();
}

// ===== Drag and Drop Functions =====

/**
 * Handle drag start event
 * @param {DragEvent} event - Drag event
 */
function handleDragStart(event) {
  const taskId = event.target.getAttribute('data-task-id');
  const taskIndex = appState.tasks.findIndex(task => task.id === taskId);
  
  appState.draggedElement = event.target;
  appState.draggedIndex = taskIndex;
  
  event.target.classList.add('dragging');
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/html', event.target.innerHTML);
}

/**
 * Handle drag end event
 * @param {DragEvent} event - Drag event
 */
function handleDragEnd(event) {
  event.target.classList.remove('dragging');
  
  // Remove all drag-over classes
  document.querySelectorAll('.md-list-item').forEach(item => {
    item.classList.remove('drag-over');
  });
  
  appState.draggedElement = null;
  appState.draggedIndex = null;
}

/**
 * Handle drag over event
 * @param {DragEvent} event - Drag event
 */
function handleDragOver(event) {
  if (event.preventDefault) {
    event.preventDefault();
  }
  
  event.dataTransfer.dropEffect = 'move';
  
  return false;
}

/**
 * Handle drag enter event
 * @param {DragEvent} event - Drag event
 */
function handleDragEnter(event) {
  if (event.target.classList.contains('md-list-item') && event.target !== appState.draggedElement) {
    event.target.classList.add('drag-over');
  }
}

/**
 * Handle drag leave event
 * @param {DragEvent} event - Drag event
 */
function handleDragLeave(event) {
  if (event.target.classList.contains('md-list-item')) {
    event.target.classList.remove('drag-over');
  }
}

/**
 * Handle drop event
 * @param {DragEvent} event - Drag event
 */
async function handleDrop(event) {
  if (event.stopPropagation) {
    event.stopPropagation();
  }
  
  if (event.target.classList.contains('md-list-item') && event.target !== appState.draggedElement) {
    const targetTaskId = event.target.getAttribute('data-task-id');
    const targetIndex = appState.tasks.findIndex(task => task.id === targetTaskId);
    
    if (appState.draggedIndex !== null && targetIndex !== null && appState.draggedIndex !== targetIndex) {
      // Reorder tasks array
      const draggedTask = appState.tasks[appState.draggedIndex];
      appState.tasks.splice(appState.draggedIndex, 1);
      appState.tasks.splice(targetIndex, 0, draggedTask);
      
      // Save the new order
      await saveState();
      
      // Re-render tasks
      renderTasks();
      
      const lang = getCurrentLanguage();
      showStatusMessage('taskReordered');
      announceToScreenReader(t('taskReordered', lang));
    }
  }
  
  return false;
}

/**
 * Update task counter display
 */
function updateTaskCounter() {
  if (!appState.tasks || !Array.isArray(appState.tasks)) {
    elements.activeCount.textContent = '0';
    const lang = getCurrentLanguage();
    elements.taskCounter.setAttribute('aria-label', t('taskCounterLabel', lang, { active: 0, total: 0 }));
    return;
  }
  
  const activeTasks = appState.tasks.filter(t => !t.completed).length;
  const totalTasks = appState.tasks.length;
  const lang = getCurrentLanguage();
  
  elements.activeCount.textContent = activeTasks;
  elements.taskCounter.setAttribute('aria-label', t('taskCounterLabel', lang, { active: activeTasks, total: totalTasks }));
}

/**
 * Update character counter for task input
 * @param {number} length - Current text length
 */
function updateCharCounter(length) {
  elements.charCount.textContent = `${length}/${CONFIG.MAX_TASK_LENGTH}`;
  
  // Add warning class when approaching limit
  if (length > CONFIG.MAX_TASK_LENGTH * 0.9) {
    elements.charCount.style.color = 'var(--md-sys-color-error)';
  } else {
    elements.charCount.style.color = '';
  }
}

/**
 * Apply translations to all UI elements
 */
function applyTranslations() {
  const lang = getCurrentLanguage();
  console.log('Applying translations for language:', lang);
  
  // Update document title
  document.title = t('appTitle', lang);
  
  // Update all elements with data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.textContent = t(key, lang);
  });
  
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    element.placeholder = t(key, lang);
  });
  
  // Update aria labels
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    const key = element.getAttribute('data-i18n-aria-label');
    element.setAttribute('aria-label', t(key, lang));
  });
  
  // Update task counter text
  const activeCountElement = document.querySelector('[data-i18n="activeCount"]');
  if (activeCountElement) {
    activeCountElement.textContent = t('activeCount', lang);
  }
  
  // Update task counter aria label
  updateTaskCounter();
}

// ===== Event Listeners =====

/**
 * Handle task form submission
 * @param {Event} event - Form submit event or button click event
 */
async function handleTaskSubmit(event) {
  if (event.type === 'submit') {
    event.preventDefault();
  }
  
  const text = elements.taskInput.value.trim();
  if (!text) return;
  
  await addTask(text);
  elements.taskInput.value = '';
  updateCharCounter(0);
  elements.taskInput.focus();
}

/**
 * Handle task input changes
 */
const handleTaskInput = debounce(() => {
  const length = elements.taskInput.value.length;
  updateCharCounter(length);
}, CONFIG.DEBOUNCE_DELAY);

/**
 * Handle language toggle
 */
async function handleLanguageToggle() {
  console.log('Language toggle clicked');
  const currentLang = appState.settings?.language || 'en';
  const newLang = currentLang === 'en' ? 'zh' : 'en';
  console.log('Current language:', currentLang, 'New language:', newLang);
  appState.settings.language = newLang;
  applyTranslations();
  await saveState();
  showStatusMessage(newLang === 'zh' ? 'languageSwitched' : 'languageSwitchedLight');
}

/**
 * Handle theme toggle
 */
async function handleThemeToggle() {
  const newTheme = appState.settings.theme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
  await saveState();
  showStatusMessage(newTheme === 'dark' ? 'themeSwitched' : 'themeSwitchedLight');
}

/**
 * Handle keyboard shortcuts
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleKeyboardShortcuts(event) {
  // Ctrl/Cmd + K: Focus task input
  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault();
    elements.taskInput.focus();
  }
  
  // Ctrl/Cmd + D: Toggle theme
  if ((event.ctrlKey || event.metaKey) && event.key === 'd') {
    event.preventDefault();
    handleThemeToggle();
  }
  
  // Ctrl/Cmd + L: Toggle language
  if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
    event.preventDefault();
    handleLanguageToggle();
  }
  
  // Escape: Cancel editing
  if (event.key === 'Escape' && appState.editingTaskId) {
    event.preventDefault();
    cancelEditing();
  }
}

// ===== Initialize Application =====

/**
 * Initialize the application
 */
async function initializeApp() {
  try {
    // Load saved state
    await loadState();
    
    // Set up event listeners
    elements.taskForm.addEventListener('submit', handleTaskSubmit);
    elements.addTaskBtn.addEventListener('click', handleTaskSubmit);
    elements.taskInput.addEventListener('input', handleTaskInput);
    elements.themeToggle.addEventListener('click', handleThemeToggle);
    elements.langToggle.addEventListener('click', handleLanguageToggle);
    elements.clearCompletedBtn.addEventListener('click', clearCompletedTasks);
    elements.clearAllBtn.addEventListener('click', clearAllTasks);
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Initial render
    renderTasks();
    updateTaskCounter();
    updateCharCounter(0);
    applyTranslations();
    
    // Focus on task input
    elements.taskInput.focus();
    
      } catch (error) {
        showStatusMessage('Error initializing app');
  }
}

// ===== Start the Application =====

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}