// Timer constants
export const DEFAULT_WORK_DURATION = 25; // minutes
export const DEFAULT_BREAK_DURATION = 5; // minutes
export const TIMER_INTERVAL = 1000; // milliseconds

// Notification constants
export const WORK_COMPLETE_NOTIFICATION = {
  title: 'Work Session Complete!',
  body: 'Great job! Time for a break.',
  sound: true,
};

export const BREAK_COMPLETE_NOTIFICATION = {
  title: 'Break Time Over!',
  body: 'Ready to get back to work?',
  sound: true,
};

// Storage keys
export const STORAGE_KEYS = {
  SETTINGS: '@pomodoro_settings',
  SESSIONS: '@pomodoro_sessions',
  STATS: '@pomodoro_stats',
} as const;

// Colors - Blue Modern Theme
export const COLORS = {
  // Primary Colors (Blue)
  blue50: '#eff6ff',
  blue100: '#dbeafe',
  blue300: '#93c5fd',
  blue500: '#3b82f6',
  blue600: '#2563eb',
  blue700: '#1d4ed8',
  blue800: '#1e40af',

  // Secondary Colors (Light Blue/Cyan)
  cyan50: '#ecfeff',
  cyan100: '#cffafe',
  cyan400: '#22d3ee',
  cyan500: '#06b6d4',
  cyan600: '#0891b2',

  // Accent Colors
  indigo500: '#6366f1',
  indigo600: '#4f46e5',
  
  // Success (Green)
  green500: '#10b981',
  green600: '#059669',

  // Warning (Amber)
  amber500: '#f59e0b',
  amber600: '#d97706',

  // Work Session Colors (Deep Blue)
  workBg: '#eff6ff',
  workColor: '#1e40af',

  // Break Session Colors (Light Cyan)
  breakBg: '#ecfeff',
  breakColor: '#0891b2',

  // Neutral Colors
  gray50: '#f9fafb',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray400: '#9ca3af',
  gray600: '#4b5563',
  gray700: '#374151',
  gray800: '#1f2937',
  gray900: '#111827',
  white: '#ffffff',

  // Semantic Colors (for easy reference)
  primary: '#3b82f6', // blue500
  primaryDark: '#2563eb', // blue600
  secondary: '#06b6d4', // cyan500
  work: '#1e40af', // blue800
  break: '#0891b2', // cyan600
  background: '#eff6ff', // blue50
  cardBg: '#ffffff',
  text: '#1f2937', // gray800
  textLight: '#4b5563', // gray600
  textMuted: '#9ca3af', // gray400
  success: '#10b981', // green500
  warning: '#f59e0b', // amber500
  danger: '#ef4444', // red500
  border: '#e5e7eb', // gray200
} as const;

// Fonts and sizes
export const FONTS = {
  regular: 'System',
  bold: 'System',
  light: 'System',
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 48,
} as const;

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;