import { createTheme } from '@mui/material/styles';

// Create a green theme for the traffic management system
export const greenTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2E7D32', // Dark green
      light: '#4CAF50', // Light green
      dark: '#1B5E20', // Very dark green
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#66BB6A', // Medium green
      light: '#81C784', // Lighter green
      dark: '#388E3C', // Darker green
      contrastText: '#ffffff',
    },
    success: {
      main: '#4CAF50',
      light: '#81C784',
      dark: '#388E3C',
    },
    warning: {
      main: '#FF9800',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    error: {
      main: '#F44336',
      light: '#EF5350',
      dark: '#D32F2F',
    },
    info: {
      main: '#2196F3',
      light: '#42A5F5',
      dark: '#1976D2',
    },
    background: {
      default: '#F8F9FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1B5E20',
      secondary: '#2E7D32',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      color: '#1B5E20',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
      color: '#1B5E20',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      color: '#2E7D32',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.25rem',
      color: '#2E7D32',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.125rem',
      color: '#2E7D32',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
      color: '#2E7D32',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(46, 125, 50, 0.1)',
          border: '1px solid rgba(46, 125, 50, 0.12)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(46, 125, 50, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#2E7D32',
          boxShadow: '0 2px 8px rgba(46, 125, 50, 0.2)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
  },
});

export default greenTheme;
