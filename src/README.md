# Todo List Chrome Extension

A clean, simple, and efficient todo list extension for Chrome with local storage, automatic cleanup, and modern UI.

## Features

### ✅ Core Features
- **Task Management**: Add, complete, edit, and delete tasks
- **Undo Functionality**: Restore recently deleted tasks within 30 minutes
- **Local Storage**: All data stored locally using Chrome Storage API
- **Automatic Cleanup**: Tasks older than 5 days are automatically removed
- **Theme Support**: Light and dark theme support
- **Responsive Design**: Works perfectly on all screen sizes

### 🎨 User Interface
- **Clean Design**: Minimalist interface focused on productivity
- **Smooth Animations**: Beautiful transitions and micro-interactions
- **Keyboard Shortcuts**: Power user support with keyboard navigation
- **Accessibility**: Full screen reader and keyboard navigation support
- **Character Counter**: Real-time character count with warnings

### 🔧 Technical Features
- **Chrome Extension Manifest V3**: Latest Chrome extension standards
- **Service Worker**: Background process for maintenance and cleanup
- **Performance Optimized**: Fast loading and smooth interactions
- **No External Dependencies**: Pure vanilla JavaScript implementation
- **Privacy Focused**: No data ever leaves your browser

## Installation

### Development Installation

1. **Clone or download the extension files**
2. **Open Chrome Extensions page**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" toggle
3. **Load the extension**
   - Click "Load unpacked"
   - Select the `/src` directory
4. **Pin the extension** to your toolbar for easy access

### Chrome Web Store

*Coming soon to the Chrome Web Store*

## Usage

### Basic Operations

1. **Add a Task**: Type in the input field and press Enter or click "Add"
2. **Complete a Task**: Click the checkbox next to a task
3. **Edit a Task**: Click on the task text to edit inline
4. **Delete a Task**: Click the delete icon (🗑️) that appears on hover
5. **Undo Delete**: Click the "Undo" button that appears after deletion

### Keyboard Shortcuts

- **Ctrl/Cmd + K**: Focus task input
- **Ctrl/Cmd + D**: Toggle theme
- **Escape**: Blur from input fields
- **Enter**: Submit form or save edit
- **Escape**: Cancel editing

### Bulk Operations

- **Clear Completed**: Remove all completed tasks at once
- **Clear All**: Remove all tasks (requires confirmation)

## File Structure

```
src/
├── manifest.json              # Extension configuration
├── popup.html                # Main popup interface
├── popup.css                 # Styles and themes
├── popup.js                  # Main application logic
├── background.js             # Background service worker
├── icons/                    # Extension icons
│   ├── icon16.svg
│   ├── icon32.svg
│   ├── icon48.svg
│   └── icon128.svg
└── README.md                 # This file
```

## Data Management

### Storage Structure

The extension uses Chrome's Storage API to persist data:

```javascript
{
  "tasks": [
    {
      "id": "unique-task-id",
      "text": "Task description",
      "completed": false,
      "createdAt": "2025-08-12T10:30:00Z",
      "completedAt": null
    }
  ],
  "deletedTasks": [
    {
      "id": "deleted-task-id",
      "text": "Deleted task description",
      "completed": false,
      "createdAt": "2025-08-12T09:30:00Z",
      "deletedAt": "2025-08-12T10:30:00Z"
    }
  ],
  "settings": {
    "theme": "light",
    "lastCleanup": "2025-08-12T10:30:00Z"
  }
}
```

### Data Retention

- **Active Tasks**: Automatically removed after 5 days
- **Deleted Tasks**: Available for undo for 30 minutes
- **Settings**: Preserved across sessions
- **Cleanup**: Runs automatically on startup and periodically

### Privacy

- **No External APIs**: All processing happens locally
- **No Tracking**: No analytics or user tracking
- **No Cloud Storage**: Data never leaves your browser
- **No Permissions**: Minimal required permissions only

## Technical Details

### Chrome Extension Architecture

- **Manifest V3**: Latest Chrome extension standards
- **Service Worker**: Background process for maintenance
- **Popup Interface**: Main user interface
- **Storage API**: Chrome Storage for data persistence
- **Content Security Policy**: Proper security configurations

### Performance Optimizations

- **Debounced Input**: Efficient input handling
- **Virtual Scrolling**: Optimized for large task lists
- **Lazy Loading**: Efficient resource loading
- **Memory Management**: Proper cleanup and garbage collection

### Browser Compatibility

- **Chrome 88+**: Primary target
- **Edge 88+**: Supported
- **Opera 74+**: Supported
- **Firefox**: Limited support (different extension architecture)

## Customization

### Themes

The extension includes two built-in themes:

- **Light Theme**: Clean, bright interface
- **Dark Theme**: Easy on the eyes for low-light environments

### CSS Variables

All styling uses CSS custom properties for easy customization:

```css
:root {
  --color-primary: #4285f4;
  --color-background: #ffffff;
  --color-text-primary: #202124;
  /* ... more variables */
}
```

### Configuration

Key configuration options in `popup.js`:

```javascript
const CONFIG = {
  MAX_TASK_LENGTH: 200,
  TASK_RETENTION_DAYS: 5,
  UNDO_RETENTION_MINUTES: 30,
  CLEANUP_INTERVAL_MINUTES: 60
};
```

## Development

### Building

No build process required - the extension uses vanilla HTML, CSS, and JavaScript.

### Testing

1. **Manual Testing**: Test all features in Chrome
2. **Cross-browser**: Test in Chrome, Edge, and Opera
3. **Performance**: Test with large task lists (1000+ tasks)
4. **Accessibility**: Test with screen readers and keyboard navigation

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Troubleshooting

### Common Issues

**Extension won't load:**
- Check that all files are in the correct locations
- Ensure manifest.json is valid
- Check browser console for errors

**Tasks not saving:**
- Verify Chrome Storage permissions
- Check for storage quota exceeded
- Look for JavaScript errors in console

**Performance issues:**
- Clear old tasks manually
- Check browser memory usage
- Disable other extensions temporarily

### Debug Mode

The extension includes debug logging:

```javascript
// View logs in Chrome DevTools
chrome.storage.local.get(['debugLogs'], (result) => {
  console.log('Extension logs:', result.debugLogs);
});
```

## Privacy Policy

### Data Collection

- **No Data Collection**: This extension does not collect any user data
- **Local Storage Only**: All data is stored locally on your device
- **No Analytics**: No usage analytics or tracking
- **No External Communication**: No network requests are made

### Data Security

- **Chrome Storage API**: Uses Chrome's secure storage system
- **No Third-party Access**: Data is never shared with third parties
- **User Control**: Users can clear all data at any time

## License

This project is licensed under the MIT License. See LICENSE file for details.

## Support

### Getting Help

- **Documentation**: Read this README thoroughly
- **Chrome Web Store**: Check for updates and reviews
- **GitHub Issues**: Report bugs or request features

### Feature Requests

We welcome feature requests! Please submit them through GitHub Issues with:

- Clear description of the feature
- Use case examples
- Implementation suggestions (if applicable)

### Bug Reports

When reporting bugs, please include:

- Chrome version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
- Console errors (if any)

## Changelog

### Version 1.0.0 (2025-08-12)

- Initial release
- Core task management features
- Light and dark theme support
- Automatic data cleanup
- Undo functionality
- Keyboard shortcuts
- Full accessibility support
- Responsive design

## Roadmap

### Upcoming Features

- **Task Categories**: Organize tasks with tags or categories
- **Due Dates**: Add due dates and reminders
- **Export/Import**: Backup and restore tasks
- **Statistics**: Task completion analytics
- **Sync**: Optional cloud synchronization

### Known Limitations

- No mobile app support
- Limited cross-browser compatibility
- No advanced filtering or sorting
- No collaboration features

---

**Created with ❤️ for productivity enthusiasts**

This extension is designed to be simple, fast, and reliable. It focuses on the core task management experience without unnecessary complexity.