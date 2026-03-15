export const colors = {
  light: {
    // Primary colors
    primary: '#2563eb', // blue-600
    primaryLight: '#eff6ff', // blue-50
    primaryDark: '#1d4ed8', // blue-700
    
    // Neutral colors
    background: '#ffffff',
    surface: '#ffffff',
    text: '#111827',
    textSecondary: '#4b5563',
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    
    // Status colors
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  dark: {
    // Primary colors
    primary: '#2563eb', // blue-600
    primaryLight: '#2d3748', // dark gray
    primaryDark: '#1d4ed8', // blue-700
    
    // Neutral colors
    background: '#0f1117', // very dark background
    surface: '#161b22', // dark surface
    text: '#c9d1d9', // muted light gray text
    textSecondary: '#8b949e', // muted secondary text
    border: '#30363d', // subtle border
    borderLight: '#21262d', // slightly lighter border
    
    // Status colors
    success: '#3d8b40',
    warning: '#d29922',
    error: '#da3633',
    info: '#3b82f6',
  },
};

export function getColors(isDark: boolean) {
  return isDark ? colors.dark : colors.light;
}
