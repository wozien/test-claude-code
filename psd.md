# Product Specification Document (PSD) - Chrome Extension Todo List

## Document Overview
- **PSD Title**: Chrome Extension Todo List UI Design Specification
- **Version**: 1.0
- **Date**: 2025-08-12
- **Author**: UI/UX Designer
- **Target Audience**: Frontend Developers

## 1. Visual Design Guidelines

### 1.1 Color Palette

#### Light Theme
```css
/* Primary Colors */
--color-primary: #4285f4;      /* Google Blue */
--color-primary-hover: #3367d6;
--color-primary-active: #2e56c7;

/* Secondary Colors */
--color-secondary: #34a853;    /* Google Green */
--color-secondary-hover: #2d8e47;
--color-danger: #ea4335;       /* Google Red */
--color-danger-hover: #d33b2c;
--color-warning: #fbbc04;      /* Google Yellow */
--color-warning-hover: #e0a800;

/* Neutral Colors */
--color-background: #ffffff;
--color-surface: #f8f9fa;
--color-surface-hover: #e8eaed;
--color-border: #dadce0;
--color-text-primary: #202124;
--color-text-secondary: #5f6368;
--color-text-disabled: #9aa0a6;
--color-shadow: rgba(0, 0, 0, 0.1);
```

#### Dark Theme
```css
/* Primary Colors */
--color-primary: #8ab4f8;
--color-primary-hover: #7cb0f5;
--color-primary-active: #6fa5f2;

/* Secondary Colors */
--color-secondary: #81c995;
--color-secondary-hover: #73c186;
--color-danger: #f28b82;
--color-danger-hover: #ee7b74;
--color-warning: #fdd663;
--color-warning-hover: #fcc948;

/* Neutral Colors */
--color-background: #202124;
--color-surface: #292a2d;
--color-surface-hover: #3c3d3f;
--color-border: #5f6368;
--color-text-primary: #e8eaed;
--color-text-secondary: #9aa0a6;
--color-text-disabled: #5f6368;
--color-shadow: rgba(0, 0, 0, 0.3);
```

### 1.2 Typography

```css
/* Font Stack */
--font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
--font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', monospace;

/* Font Sizes */
--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-base: 16px;
--font-size-lg: 18px;
--font-size-xl: 20px;
--font-size-2xl: 24px;

/* Font Weights */
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

/* Line Heights */
--line-height-tight: 1.25;
--line-height-base: 1.5;
--line-height-loose: 1.75;

/* Letter Spacing */
--letter-spacing-tight: -0.025em;
--letter-spacing-normal: 0;
--letter-spacing-wide: 0.025em;
```

### 1.3 Spacing System

```css
/* Base Unit */
--spacing-unit: 4px;

/* Spacing Scale */
--spacing-xs: calc(var(--spacing-unit) * 1);    /* 4px */
--spacing-sm: calc(var(--spacing-unit) * 2);    /* 8px */
--spacing-md: calc(var(--spacing-unit) * 3);    /* 12px */
--spacing-base: calc(var(--spacing-unit) * 4);  /* 16px */
--spacing-lg: calc(var(--spacing-unit) * 6);    /* 24px */
--spacing-xl: calc(var(--spacing-unit) * 8);    /* 32px */
--spacing-2xl: calc(var(--spacing-unit) * 12); /* 48px */
--spacing-3xl: calc(var(--spacing-unit) * 16); /* 64px */
```

### 1.4 Border Radius & Shadows

```css
/* Border Radius */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;

/* Shadows */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
```

### 1.5 Transitions & Animations

```css
/* Transitions */
--transition-fast: 150ms ease-in-out;
--transition-base: 200ms ease-in-out;
--transition-slow: 300ms ease-in-out;

/* Keyframe Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
```

## 2. Component Specifications

### 2.1 Header Component

```css
.header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding: var(--spacing-md) var(--spacing-lg);
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 60px;
}

.header__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin: 0;
}

.header__controls {
  display: flex;
  gap: var(--spacing-sm);
  align-items: center;
}

.header__counter {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--color-surface-hover);
  border-radius: var(--radius-full);
}

.header__theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  transition: all var(--transition-base);
}

.header__theme-toggle:hover {
  background: var(--color-surface-hover);
  color: var(--color-text-primary);
}
```

### 2.2 Task Input Component

```css
.task-input {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
}

.task-input__form {
  display: flex;
  gap: var(--spacing-sm);
  align-items: center;
}

.task-input__field {
  flex: 1;
  padding: var(--spacing-md);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-family: var(--font-family-base);
  background: var(--color-background);
  color: var(--color-text-primary);
  transition: all var(--transition-base);
}

.task-input__field:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.1);
}

.task-input__field::placeholder {
  color: var(--color-text-disabled);
}

.task-input__button {
  background: var(--color-primary);
  color: white;
  border: none;
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-base);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.task-input__button:hover {
  background: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.task-input__button:active {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}

.task-input__button:disabled {
  background: var(--color-text-disabled);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.task-input__char-count {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-xs);
  text-align: right;
}

.task-input__char-count.warning {
  color: var(--color-warning);
}

.task-input__char-count.error {
  color: var(--color-danger);
}
```

### 2.3 Task List Component

```css
.task-list {
  max-height: 400px;
  overflow-y: auto;
  background: var(--color-background);
}

.task-list__empty-state {
  padding: var(--spacing-2xl) var(--spacing-lg);
  text-align: center;
  color: var(--color-text-secondary);
}

.task-list__empty-icon {
  font-size: 48px;
  margin-bottom: var(--spacing-md);
  opacity: 0.5;
}

.task-list__empty-text {
  font-size: var(--font-size-base);
  margin-bottom: var(--spacing-sm);
}

.task-list__empty-subtext {
  font-size: var(--font-size-sm);
  opacity: 0.8;
}

/* Scrollbar Styling */
.task-list::-webkit-scrollbar {
  width: 6px;
}

.task-list::-webkit-scrollbar-track {
  background: var(--color-surface);
}

.task-list::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: var(--radius-full);
}

.task-list::-webkit-scrollbar-thumb:hover {
  background: var(--color-text-secondary);
}
```

### 2.4 Task Item Component

```css
.task-item {
  padding: var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  transition: all var(--transition-base);
  animation: fadeIn var(--transition-base);
}

.task-item:hover {
  background: var(--color-surface-hover);
}

.task-item.completed {
  opacity: 0.7;
}

.task-item.completed .task-item__text {
  text-decoration: line-through;
  color: var(--color-text-secondary);
}

.task-item__checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-background);
  cursor: pointer;
  transition: all var(--transition-base);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.task-item__checkbox:hover {
  border-color: var(--color-primary);
}

.task-item__checkbox.checked {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.task-item__checkbox.checked::after {
  content: '✓';
  color: white;
  font-size: 14px;
  font-weight: var(--font-weight-bold);
}

.task-item__text {
  flex: 1;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  line-height: var(--line-height-base);
  word-wrap: break-word;
  cursor: pointer;
}

.task-item__text.editing {
  background: var(--color-background);
  border: 2px solid var(--color-primary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  outline: none;
}

.task-item__actions {
  display: flex;
  gap: var(--spacing-xs);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.task-item:hover .task-item__actions {
  opacity: 1;
}

.task-item__button {
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-xs);
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  transition: all var(--transition-base);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

.task-item__button:hover {
  background: var(--color-surface-hover);
  color: var(--color-text-primary);
}

.task-item__button.delete:hover {
  background: var(--color-danger);
  color: white;
}

.task-item__timestamp {
  font-size: var(--font-size-xs);
  color: var(--color-text-disabled);
  margin-top: var(--spacing-xs);
}

.task-item__undo {
  background: var(--color-warning);
  color: var(--color-text-primary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.task-item__undo:hover {
  background: var(--color-warning-hover);
}
```

### 2.5 Action Buttons Component

```css
.action-buttons {
  padding: var(--spacing-md) var(--spacing-lg);
  border-top: 1px solid var(--color-border);
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  flex-wrap: wrap;
}

.action-button {
  background: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-base);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.action-button:hover {
  background: var(--color-surface-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.action-button:active {
  transform: translateY(0);
  box-shadow: none;
}

.action-button.danger {
  color: var(--color-danger);
  border-color: var(--color-danger);
}

.action-button.danger:hover {
  background: var(--color-danger);
  color: white;
}
```

## 3. Layout and Responsive Design

### 3.1 Popup Container

```css
.popup-container {
  width: 100%;
  max-width: 400px;
  min-height: 500px;
  max-height: 600px;
  background: var(--color-background);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: var(--font-family-base);
  color: var(--color-text-primary);
}

/* Theme Classes */
.popup-container.light-theme {
  /* Light theme variables are default */
}

.popup-container.dark-theme {
  /* Dark theme variables applied */
  color-scheme: dark;
}
```

### 3.2 Responsive Breakpoints

```css
/* Mobile Small */
@media (max-width: 320px) {
  .popup-container {
    max-width: 100vw;
    border-radius: 0;
  }
  
  .header__title {
    font-size: var(--font-size-base);
  }
  
  .task-input__form {
    flex-direction: column;
  }
  
  .task-input__button {
    width: 100%;
    justify-content: center;
  }
}

/* Mobile Medium */
@media (min-width: 321px) and (max-width: 375px) {
  .popup-container {
    max-width: 350px;
  }
}

/* Mobile Large */
@media (min-width: 376px) and (max-width: 425px) {
  .popup-container {
    max-width: 400px;
  }
}

/* Desktop */
@media (min-width: 426px) {
  .popup-container {
    max-width: 400px;
    margin: 0 auto;
  }
}
```

### 3.3 Grid System

```css
.grid {
  display: grid;
  gap: var(--spacing-md);
}

.grid-1 {
  grid-template-columns: 1fr;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-auto {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

@media (max-width: 480px) {
  .grid-2,
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
```

## 4. Interaction Design

### 4.1 Hover States

```css
/* Interactive Elements */
.interactive {
  transition: all var(--transition-base);
  cursor: pointer;
}

.interactive:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.interactive:active {
  transform: translateY(0);
  box-shadow: none;
}

/* Button Hover States */
.button-primary:hover {
  background: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
}

.button-secondary:hover {
  background: var(--color-surface-hover);
  border-color: var(--color-primary);
}

.button-danger:hover {
  background: var(--color-danger-hover);
  box-shadow: var(--shadow-md);
}

/* Task Item Hover */
.task-item:hover {
  background: var(--color-surface-hover);
}

.task-item:hover .task-item__actions {
  opacity: 1;
}
```

### 4.2 Focus States

```css
/* Focus Styles */
:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

:focus:not(:focus-visible) {
  outline: none;
}

:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* High Contrast Focus */
.focus-high-contrast:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(66, 133, 244, 0.2);
}
```

### 4.3 Loading States

```css
.loading {
  position: relative;
  pointer-events: none;
}

.loading::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-skeleton {
  background: linear-gradient(90deg, var(--color-surface) 25%, var(--color-surface-hover) 50%, var(--color-surface) 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### 4.4 Transitions

```css
/* Fade In */
.fade-in {
  animation: fadeIn var(--transition-base);
}

/* Slide In */
.slide-in {
  animation: slideIn var(--transition-base);
}

/* Scale */
.scale-in {
  animation: scaleIn var(--transition-base);
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Page Transitions */
.page-transition-enter {
  opacity: 0;
  transform: translateX(20px);
}

.page-transition-enter-active {
  opacity: 1;
  transform: translateX(0);
  transition: all var(--transition-base);
}

.page-transition-exit {
  opacity: 1;
  transform: translateX(0);
}

.page-transition-exit-active {
  opacity: 0;
  transform: translateX(-20px);
  transition: all var(--transition-base);
}
```

## 5. Accessibility

### 5.1 Keyboard Navigation

```css
/* Keyboard Focus */
.keyboard-focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Skip Links */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-primary);
  color: white;
  padding: var(--spacing-sm);
  text-decoration: none;
  border-radius: 0 0 var(--radius-md) 0;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}

/* Keyboard Shortcuts */
.keyboard-shortcut {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--font-size-xs);
  font-family: var(--font-family-mono);
  color: var(--color-text-secondary);
}
```

### 5.2 Screen Reader Support

```html
<!-- ARIA Labels -->
<button aria-label="Add task">+</button>
<button aria-label="Delete task" aria-describedby="delete-warning">
  <span aria-hidden="true">×</span>
</button>

<!-- Screen Reader Only -->
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

<!-- Live Regions -->
<div aria-live="polite" aria-atomic="true" class="sr-only">
  <span id="task-notification"></span>
</div>

<!-- Status Messages -->
<div role="status" aria-live="polite" class="sr-only">
  <span id="status-message"></span>
</div>
```

### 5.3 Color Contrast

```css
/* High Contrast Mode */
@media (prefers-contrast: high) {
  :root {
    --color-border: #000000;
    --color-text-secondary: #000000;
    --color-surface-hover: #cccccc;
  }
  
  .task-item__checkbox {
    border-width: 3px;
  }
  
  .button {
    border-width: 2px;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 5.4 Focus Management

```javascript
// Focus trap for modal dialogs
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusableElement = focusableElements[0];
  const lastFocusableElement = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusableElement) {
          lastFocusableElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusableElement) {
          firstFocusableElement.focus();
          e.preventDefault();
        }
      }
    }
  });
}
```

## 6. Design Assets

### 6.1 Icon Specifications

#### Icon Sizes
- **16x16px**: Used in toolbar and small buttons
- **24x24px**: Used in buttons and controls
- **32x32px**: Used in larger buttons and featured areas
- **48x48px**: Used in empty states and illustrations

#### Icon Styles
```css
.icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.icon-sm {
  width: 16px;
  height: 16px;
}

.icon-lg {
  width: 32px;
  height: 32px;
}

.icon-xl {
  width: 48px;
  height: 48px;
}
```

#### Required Icons
- **Add Task**: Plus icon (+)
- **Complete Task**: Checkmark icon (✓)
- **Delete Task**: Trash/X icon
- **Undo**: Arrow back/undo icon
- **Edit**: Pencil icon
- **Theme Toggle**: Sun/Moon icon
- **Clear All**: Broom/clear icon
- **Clear Completed**: Filter icon

### 6.2 Chrome Extension Icons

#### Icon Requirements
- **16x16px**: Favicon size
- **32x32px**: Taskbar size
- **48x48px**: Extension management page
- **128x128px**: Chrome Web Store

#### Icon Design Guidelines
- **Primary Icon**: Simple todo list/checklist symbol
- **Color Scheme**: Use primary color palette
- **Style**: Flat, minimalist design
- **Background**: Transparent or solid color
- **Visibility**: Clear at small sizes

#### Icon Templates
```svg
<!-- 128x128px Extension Icon -->
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <!-- Background circle -->
  <circle cx="64" cy="64" r="60" fill="#4285f4"/>
  
  <!-- Checklist lines -->
  <rect x="30" y="40" width="60" height="4" rx="2" fill="white"/>
  <rect x="30" y="55" width="60" height="4" rx="2" fill="white"/>
  <rect x="30" y="70" width="60" height="4" rx="2" fill="white"/>
  <rect x="30" y="85" width="60" height="4" rx="2" fill="white"/>
  
  <!-- Checkmark on first item -->
  <path d="M35 42 L40 47 L50 37" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

### 6.3 Image Requirements

#### Screenshots for Chrome Web Store
- **1280x800px**: Desktop screenshot
- **640x400px**: Mobile screenshot
- **Format**: PNG or JPEG
- **Quality**: High resolution, no compression artifacts

#### Screenshot Guidelines
- Show extension popup in use
- Include task creation, completion, and management
- Demonstrate both light and dark themes
- Show mobile responsiveness
- Include browser context for placement

## 7. Implementation Notes

### 7.1 CSS Architecture

```css
/* CSS Custom Properties for Theming */
:root {
  /* Light theme (default) */
  --color-primary: #4285f4;
  --color-background: #ffffff;
  /* ... other light theme variables */
}

[data-theme="dark"] {
  /* Dark theme variables */
  --color-primary: #8ab4f8;
  --color-background: #202124;
  /* ... other dark theme variables */
}

/* Component-based CSS structure */
.component {
  /* Base styles */
}

.component--modifier {
  /* Modifier styles */
}

.component__element {
  /* Element styles */
}

.component__element--modifier {
  /* Element modifier styles */
}
```

### 7.2 JavaScript Integration

```javascript
// Theme management
const themeManager = {
  init() {
    this.loadTheme();
    this.setupThemeToggle();
  },
  
  loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  },
  
  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  }
};

// Accessibility enhancements
const accessibility = {
  init() {
    this.setupKeyboardNavigation();
    this.setupScreenReaderAnnouncements();
  },
  
  announceToScreenReader(message) {
    const announcement = document.getElementById('status-message');
    announcement.textContent = message;
    setTimeout(() => {
      announcement.textContent = '';
    }, 1000);
  }
};
```

### 7.3 Performance Considerations

```css
/* Performance optimizations */
.task-item {
  will-change: transform;
  backface-visibility: hidden;
}

/* Hardware acceleration */
.popup-container {
  transform: translateZ(0);
}

/* Optimize animations */
@media (prefers-reduced-motion: no-preference) {
  .animated {
    animation-duration: var(--transition-base);
  }
}
```

## 8. Browser Compatibility

### 8.1 Supported Browsers
- **Chrome 88+**: Primary target
- **Edge 88+**: Secondary target
- **Opera 74+**: Secondary target
- **Safari 14+**: Limited support
- **Firefox 85+**: Future consideration

### 8.2 Fallback Strategies

```css
/* CSS Feature Detection */
@supports not (backdrop-filter: blur(10px)) {
  .modal-backdrop {
    background: rgba(0, 0, 0, 0.8);
  }
}

/* Legacy Browser Support */
@supports not (display: grid) {
  .grid {
    display: flex;
    flex-wrap: wrap;
  }
  
  .grid > * {
    flex: 1 1 200px;
    margin: var(--spacing-sm);
  }
}
```

## 9. Testing Guidelines

### 9.1 Visual Testing
- **Color Contrast**: Use WCAG contrast checker
- **Responsive Design**: Test on all breakpoint sizes
- **Theme Switching**: Verify both themes work correctly
- **Animation Performance**: Ensure smooth 60fps animations

### 9.2 Accessibility Testing
- **Keyboard Navigation**: Tab through all interactive elements
- **Screen Reader**: Test with NVDA, VoiceOver, JAWS
- **Color Blindness**: Test with color blindness simulators
- **Focus Management**: Verify focus traps and focus order

### 9.3 Cross-Browser Testing
- **Layout Consistency**: Verify layout across browsers
- **Feature Support**: Test CSS feature support
- **Performance**: Measure load times and interaction performance
- **Extension Integration**: Test extension-specific features

## 10. Deliverables

### 10.1 Design Files
- **Figma/Sketch Files**: Complete design system
- **Icon Set**: All required icons in multiple sizes
- **Screenshots**: Chrome Web Store ready images
- **Style Guide**: Comprehensive design documentation

### 10.2 Development Assets
- **CSS Variables**: Complete theme system
- **Component Library**: Reusable UI components
- **Icon System**: SVG icon library
- **Design Tokens**: Standardized design values

### 10.3 Documentation
- **Component Documentation**: Usage guidelines for each component
- **Accessibility Guide**: WCAG compliance documentation
- **Performance Guide**: Optimization recommendations
- **Browser Support**: Compatibility matrix and fallbacks

---

## Design Philosophy

This design specification follows these core principles:

1. **Simplicity**: Clean, minimalist interface that focuses on functionality
2. **Accessibility**: WCAG 2.1 AA compliance with keyboard navigation and screen reader support
3. **Performance**: Optimized for fast loading and smooth interactions
4. **Consistency**: Unified design language across all components
5. **Extensibility**: Modular design system that can grow with the application
6. **User-Centric**: Designed for the specific needs of todo list management in a browser extension context

The design prioritizes usability and accessibility while maintaining a modern, professional appearance that works seamlessly within the Chrome extension ecosystem.