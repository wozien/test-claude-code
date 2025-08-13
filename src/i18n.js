// ===== Chinese Internationalization =====

const translations = {
  zh: {
    // App title and main labels
    appTitle: "待办事项",
    addTask: "添加任务",
    newTask: "新任务",
    newTaskPlaceholder: "添加新任务...",
    
    // Task actions
    edit: "编辑",
    delete: "删除",
    clearCompleted: "清除已完成",
    clearAll: "清除全部",
    
    // Status messages
    taskAdded: "任务已添加",
    taskCompleted: "任务已完成",
    taskIncomplete: "任务未完成",
    taskDeleted: "任务已删除",
    taskUpdated: "任务已更新",
    allTasksCleared: "所有任务已清除",
    completedTasksCleared: "已完成任务已清除",
    noTasksToClear: "没有要清除的任务",
    noCompletedTasks: "没有已完成的任务",
    themeSwitched: "已切换到深色主题",
    themeSwitchedLight: "已切换到浅色主题",
    languageSwitched: "已切换到中文",
    languageSwitchedLight: "已切换到英文",
    
    // Counters and stats
    activeCount: "个活跃",
    charCount: "字符数",
    
    // Empty state
    emptyTitle: "还没有任务",
    emptySubtitle: "添加您的第一个任务开始使用",
    
    // Confirmation dialogs
    confirmClearCompleted: "确定要删除 {count} 个已完成的任务吗？",
    confirmClearAll: "确定要删除所有 {count} 个任务吗？此操作不可撤销。",
    
    // Accessibility
    taskLabel: "任务：{text}",
    editTask: "编辑任务：{text}",
    deleteTask: "删除任务：{text}",
    newTaskInput: "新任务输入",
    toggleTheme: "切换主题",
    taskCounterLabel: "{active} 个活跃任务，共 {total} 个任务",
    
    // Timestamps
    justNow: "刚刚",
    minutesAgo: "{count} 分钟前",
    hoursAgo: "{count} 小时前",
    daysAgo: "{count} 天前",
    
    // Errors
    errorSaving: "保存数据时出错",
    errorInitializing: "初始化应用时出错",
    errorLoading: "加载数据时出错",
    
    // Theme names
    lightTheme: "浅色主题",
    darkTheme: "深色主题",
    
    // Drag and drop
    taskReordered: "任务顺序已更新"
  },
  
  en: {
    // App title and main labels
    appTitle: "Todo List",
    addTask: "Add Task",
    newTask: "New task",
    newTaskPlaceholder: "Add a new task...",
    
    // Task actions
    edit: "Edit",
    delete: "Delete",
    clearCompleted: "Clear Completed",
    clearAll: "Clear All",
    
    // Status messages
    taskAdded: "Task added",
    taskCompleted: "Task completed",
    taskIncomplete: "Task incomplete",
    taskDeleted: "Task deleted",
    taskUpdated: "Task updated",
    allTasksCleared: "All tasks cleared",
    completedTasksCleared: "Cleared {count} completed tasks",
    noTasksToClear: "No tasks to clear",
    noCompletedTasks: "No completed tasks to clear",
    themeSwitched: "Switched to dark theme",
    themeSwitchedLight: "Switched to light theme",
    languageSwitched: "Switched to Chinese",
    languageSwitchedLight: "Switched to English",
    
    // Counters and stats
    activeCount: "active",
    charCount: "characters",
    
    // Empty state
    emptyTitle: "No tasks yet",
    emptySubtitle: "Add your first task above to get started",
    
    // Confirmation dialogs
    confirmClearCompleted: "Are you sure you want to delete {count} completed task(s)?",
    confirmClearAll: "Are you sure you want to delete all {count} task(s)? This action cannot be undone.",
    
    // Accessibility
    taskLabel: "Task: {text}",
    editTask: "Edit task: {text}",
    deleteTask: "Delete task: {text}",
    newTaskInput: "New task input",
    toggleTheme: "Toggle theme",
    taskCounterLabel: "{active} active tasks out of {total} total",
    
    // Timestamps
    justNow: "Just now",
    minutesAgo: "{count}m ago",
    hoursAgo: "{count}h ago",
    daysAgo: "{count}d ago",
    
    // Errors
    errorSaving: "Error saving data",
    errorInitializing: "Error initializing app",
    errorLoading: "Error loading data",
    
    // Theme names
    lightTheme: "Light theme",
    darkTheme: "Dark theme",
    
    // Drag and drop
    taskReordered: "Task order updated"
  }
};

// Translation function
function t(key, lang = 'en', params = {}) {
  const translation = translations[lang]?.[key] || translations.en[key] || key;
  
  // Replace parameters in the translation
  let result = translation;
  Object.keys(params).forEach(param => {
    result = result.replace(new RegExp(`{${param}}`, 'g'), params[param]);
  });
  
  return result;
}

// Get current language from settings or browser
function getCurrentLanguage() {
  // This function should be called from popup.js where appState is available
  // For now, use browser language detection
  return (navigator.language && navigator.language.startsWith('zh')) ? 'zh' : 'en';
}

// Set language
function setLanguage(lang) {
  // This function should be called from popup.js where appState is available
  console.warn('setLanguage called but appState is not available in i18n.js');
}