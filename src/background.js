// ===== Todo List Chrome Extension - Background Service Worker =====

// ===== Configuration =====
const CONFIG = {
  TASK_RETENTION_DAYS: 5,
  UNDO_RETENTION_MINUTES: 30,
  STORAGE_KEY: 'todoExtensionData',
  CLEANUP_INTERVAL_MINUTES: 60,
  MAX_LOG_ENTRIES: 100
};

// ===== Service Worker State =====
let cleanupInterval = null;
let isInitialized = false;

// ===== Utility Functions =====

/**
 * Log message with timestamp
 * @param {string} message - Message to log
 * @param {string} level - Log level ('info', 'warn', 'error')
 */
function log(message, level = 'info') {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    level,
    message,
    source: 'background.js'
  };
  
    
  // Store log entry for debugging (limited size)
  chrome.storage.local.get(['debugLogs'], (result) => {
    const logs = result.debugLogs || [];
    logs.push(logEntry);
    
    // Keep only recent logs
    if (logs.length > CONFIG.MAX_LOG_ENTRIES) {
      logs.splice(0, logs.length - CONFIG.MAX_LOG_ENTRIES);
    }
    
    chrome.storage.local.set({ debugLogs: logs });
  });
}

/**
 * Generate a unique ID
 * @returns {string} Unique identifier
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Get current timestamp in ISO format
 * @returns {string} ISO timestamp
 */
function getCurrentTimestamp() {
  return new Date().toISOString();
}

/**
 * Check if a timestamp is older than specified days
 * @param {string} timestamp - ISO timestamp to check
 * @param {number} days - Number of days to check against
 * @returns {boolean} True if timestamp is older than specified days
 */
function isOlderThanDays(timestamp, days) {
  const date = new Date(timestamp);
  const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  return date < cutoffDate;
}

/**
 * Check if a timestamp is older than specified minutes
 * @param {string} timestamp - ISO timestamp to check
 * @param {number} minutes - Number of minutes to check against
 * @returns {boolean} True if timestamp is older than specified minutes
 */
function isOlderThanMinutes(timestamp, minutes) {
  const date = new Date(timestamp);
  const cutoffDate = new Date(Date.now() - minutes * 60 * 1000);
  return date < cutoffDate;
}

// ===== Data Management Functions =====

/**
 * Load application state from storage
 * @returns {Promise<Object>} Application state
 */
async function loadState() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get([CONFIG.STORAGE_KEY], (result) => {
      if (chrome.runtime.lastError) {
        log(`Error loading state: ${chrome.runtime.lastError.message}`, 'error');
        reject(chrome.runtime.lastError);
        return;
      }
      
      const defaultState = {
        tasks: [],
        deletedTasks: [],
        settings: {
          theme: 'light',
          lastCleanup: null
        }
      };
      
      const savedState = result[CONFIG.STORAGE_KEY] || defaultState;
      resolve(savedState);
    });
  });
}

/**
 * Save application state to storage
 * @param {Object} state - Application state to save
 * @returns {Promise<void>}
 */
async function saveState(state) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set({ [CONFIG.STORAGE_KEY]: state }, () => {
      if (chrome.runtime.lastError) {
        log(`Error saving state: ${chrome.runtime.lastError.message}`, 'error');
        reject(chrome.runtime.lastError);
        return;
      }
      
      log('State saved successfully');
      resolve();
    });
  });
}

/**
 * Perform cleanup of old tasks and deleted tasks
 * @returns {Promise<Object>} Cleanup results
 */
async function performCleanup() {
  try {
    log('Starting cleanup process');
    
    const state = await loadState();
    const now = getCurrentTimestamp();
    
    const initialTaskCount = state.tasks.length;
    const initialDeletedTaskCount = state.deletedTasks.length;
    
    // Clean up old tasks (older than retention period)
    state.tasks = state.tasks.filter(task => {
      return !isOlderThanDays(task.createdAt, CONFIG.TASK_RETENTION_DAYS);
    });
    
    // Clean up old deleted tasks (older than undo retention period)
    state.deletedTasks = state.deletedTasks.filter(task => {
      return !isOlderThanMinutes(task.deletedAt, CONFIG.UNDO_RETENTION_MINUTES);
    });
    
    // Update last cleanup timestamp
    state.settings.lastCleanup = now;
    
    // Save cleaned state
    await saveState(state);
    
    const cleanedTasks = initialTaskCount - state.tasks.length;
    const cleanedDeletedTasks = initialDeletedTaskCount - state.deletedTasks.length;
    
    const results = {
      cleanedTasks,
      cleanedDeletedTasks,
      remainingTasks: state.tasks.length,
      remainingDeletedTasks: state.deletedTasks.length,
      timestamp: now
    };
    
    if (cleanedTasks > 0 || cleanedDeletedTasks > 0) {
      log(`Cleanup completed: removed ${cleanedTasks} tasks and ${cleanedDeletedTasks} deleted tasks`);
    } else {
      log('Cleanup completed: no items to remove');
    }
    
    return results;
    
  } catch (error) {
    log(`Cleanup failed: ${error.message}`, 'error');
    throw error;
  }
}

/**
 * Get storage usage statistics
 * @returns {Promise<Object>} Storage statistics
 */
async function getStorageStats() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.getBytesInUse((bytesInUse) => {
      if (chrome.runtime.lastError) {
        log(`Error getting storage stats: ${chrome.runtime.lastError.message}`, 'error');
        reject(chrome.runtimeLastError);
        return;
      }
      
      const storageQuota = chrome.storage.local.QUOTA_BYTES_PER_ITEM;
      const usagePercent = (bytesInUse / storageQuota) * 100;
      
      const stats = {
        bytesInUse,
        storageQuota,
        usagePercent: usagePercent.toFixed(2),
        usageStatus: usagePercent > 90 ? 'critical' : usagePercent > 75 ? 'warning' : 'normal'
      };
      
      resolve(stats);
    });
  });
}

/**
 * Export all data for backup
 * @returns {Promise<Object>} Export data
 */
async function exportData() {
  try {
    const state = await loadState();
    const stats = await getStorageStats();
    
    const exportData = {
      version: '1.0.0',
      exportedAt: getCurrentTimestamp(),
      data: state,
      stats: stats
    };
    
    log('Data exported successfully');
    return exportData;
    
  } catch (error) {
    log(`Export failed: ${error.message}`, 'error');
    throw error;
  }
}

/**
 * Import data from backup
 * @param {Object} importData - Data to import
 * @returns {Promise<void>}
 */
async function importData(importData) {
  try {
    // Validate import data structure
    if (!importData || !importData.data) {
      throw new Error('Invalid import data structure');
    }
    
    // Merge with existing data, preserving current settings if not specified
    const currentState = await loadState();
    const mergedState = {
      ...currentState,
      ...importData.data,
      settings: {
        ...currentState.settings,
        ...(importData.data.settings || {})
      }
    };
    
    await saveState(mergedState);
    log('Data imported successfully');
    
  } catch (error) {
    log(`Import failed: ${error.message}`, 'error');
    throw error;
  }
}

/**
 * Clear all application data
 * @returns {Promise<void>}
 */
async function clearAllData() {
  try {
    const emptyState = {
      tasks: [],
      deletedTasks: [],
      settings: {
        theme: 'light',
        lastCleanup: getCurrentTimestamp()
      }
    };
    
    await saveState(emptyState);
    log('All data cleared successfully');
    
  } catch (error) {
    log(`Clear data failed: ${error.message}`, 'error');
    throw error;
  }
}

// ===== Scheduled Tasks =====

/**
 * Set up periodic cleanup
 */
function setupPeriodicCleanup() {
  if (cleanupInterval) {
    clearInterval(cleanupInterval);
  }
  
  // Run cleanup immediately
  performCleanup().catch(error => {
    log(`Initial cleanup failed: ${error.message}`, 'error');
  });
  
  // Set up periodic cleanup
  cleanupInterval = setInterval(() => {
    performCleanup().catch(error => {
      log(`Periodic cleanup failed: ${error.message}`, 'error');
    });
  }, CONFIG.CLEANUP_INTERVAL_MINUTES * 60 * 1000);
  
  log(`Periodic cleanup scheduled every ${CONFIG.CLEANUP_INTERVAL_MINUTES} minutes`);
}

/**
 * Stop periodic cleanup
 */
function stopPeriodicCleanup() {
  if (cleanupInterval) {
    clearInterval(cleanupInterval);
    cleanupInterval = null;
    log('Periodic cleanup stopped');
  }
}

// ===== Event Handlers =====

/**
 * Handle extension installation
 */
function handleInstall() {
  log('Extension installed');
  
  // Set up initial state
  const initialState = {
    tasks: [],
    deletedTasks: [],
    settings: {
      theme: 'light',
      lastCleanup: getCurrentTimestamp()
    }
  };
  
  saveState(initialState).catch(error => {
    log(`Failed to initialize state: ${error.message}`, 'error');
  });
  
  // Set up periodic cleanup
  setupPeriodicCleanup();
}

/**
 * Handle extension update
 */
function handleUpdate() {
  log('Extension updated');
  
  // Perform cleanup on update
  performCleanup().catch(error => {
    log(`Update cleanup failed: ${error.message}`, 'error');
  });
}

/**
 * Handle extension startup
 */
function handleStartup() {
  log('Extension started');
  
  if (!isInitialized) {
    setupPeriodicCleanup();
    isInitialized = true;
  }
}

/**
 * Handle extension shutdown
 */
function handleShutdown() {
  log('Extension shutting down');
  stopPeriodicCleanup();
  isInitialized = false;
}

// ===== Message Handling =====

/**
 * Handle messages from popup or content scripts
 * @param {Object} request - Message request
 * @param {Object} sender - Message sender
 * @param {Function} sendResponse - Response callback
 */
function handleMessage(request, sender, sendResponse) {
  log(`Received message: ${request.action}`);
  
  switch (request.action) {
    case 'performCleanup':
      performCleanup()
        .then(results => sendResponse({ success: true, results }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      return true; // Keep message channel open for async response
      
    case 'getStorageStats':
      getStorageStats()
        .then(stats => sendResponse({ success: true, stats }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      return true;
      
    case 'exportData':
      exportData()
        .then(data => sendResponse({ success: true, data }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      return true;
      
    case 'importData':
      importData(request.data)
        .then(() => sendResponse({ success: true }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      return true;
      
    case 'clearAllData':
      clearAllData()
        .then(() => sendResponse({ success: true }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      return true;
      
    case 'getLogs':
      chrome.storage.local.get(['debugLogs'], (result) => {
        const logs = result.debugLogs || [];
        sendResponse({ success: true, logs });
      });
      return true;
      
    case 'clearLogs':
      chrome.storage.local.remove(['debugLogs'], () => {
        sendResponse({ success: true });
      });
      return true;
      
    default:
      log(`Unknown action: ${request.action}`, 'warn');
      sendResponse({ success: false, error: 'Unknown action' });
  }
}

// ===== Extension Lifecycle Events =====

// Set up event listeners
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    handleInstall();
  } else if (details.reason === 'update') {
    handleUpdate();
  }
});

chrome.runtime.onStartup.addListener(handleStartup);
chrome.runtime.onSuspend.addListener(handleShutdown);

// Set up message handling
chrome.runtime.onMessage.addListener(handleMessage);

// Initialize on load
handleStartup();

// Log service worker start
log('Background service worker started');

// ===== Unload Handling =====

// Clean up when service worker is terminated
self.addEventListener('beforeunload', () => {
  log('Background service worker terminating');
  stopPeriodicCleanup();
});

// ===== Error Handling =====

// Handle uncaught errors
self.addEventListener('error', (event) => {
  log(`Uncaught error: ${event.error.message}`, 'error');
  });

// Handle unhandled promise rejections
self.addEventListener('unhandledrejection', (event) => {
  log(`Unhandled promise rejection: ${event.reason}`, 'error');
  });

// ===== Export for Testing =====

// Export functions for testing (if needed)
if (typeof self !== 'undefined' && self.importScripts) {
  // In service worker context
  self.cleanupFunctions = {
    performCleanup,
    getStorageStats,
    exportData,
    importData,
    clearAllData,
    setupPeriodicCleanup,
    stopPeriodicCleanup
  };
}