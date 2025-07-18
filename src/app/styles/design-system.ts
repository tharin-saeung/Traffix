// Design System Configuration
export const colors = {
  // Primary (Critical Actions & Brand) - Green for TRAFFIX
  primary: {
    50: 'hsl(145, 63%, 95%)',
    100: 'hsl(145, 63%, 90%)',
    500: 'hsl(145, 63%, 49%)', // Main brand green
    600: 'hsl(145, 63%, 42%)',
    700: 'hsl(145, 63%, 35%)',
    900: 'hsl(145, 63%, 20%)',
  },
  
  // Secondary (Supporting Actions) - Blue
  secondary: {
    50: 'hsl(210, 40%, 95%)',
    100: 'hsl(210, 40%, 90%)',
    500: 'hsl(210, 40%, 60%)',
    600: 'hsl(210, 40%, 50%)',
    700: 'hsl(210, 40%, 40%)',
  },
  
  // Status Colors
  status: {
    success: 'hsl(120, 60%, 45%)',
    warning: 'hsl(45, 90%, 55%)',
    danger: 'hsl(0, 75%, 55%)',
    info: 'hsl(200, 85%, 55%)',
  },
  
  // Neutral (Text & Backgrounds)
  neutral: {
    50: 'hsl(0, 0%, 98%)',
    100: 'hsl(0, 0%, 96%)',
    200: 'hsl(0, 0%, 89%)',
    300: 'hsl(0, 0%, 83%)',
    400: 'hsl(0, 0%, 64%)',
    500: 'hsl(0, 0%, 45%)',
    600: 'hsl(0, 0%, 32%)',
    700: 'hsl(0, 0%, 25%)',
    800: 'hsl(0, 0%, 15%)',
    900: 'hsl(0, 0%, 9%)',
  }
};

export const typography = {
  // Simplified to 2 font sizes
  heading: {
    fontSize: '1.125rem', // 18px
    fontWeight: '600',
    lineHeight: '1.4',
    letterSpacing: '-0.025em',
  },
  body: {
    fontSize: '0.875rem', // 14px
    fontWeight: '400',
    lineHeight: '1.5',
    letterSpacing: '0',
  }
};

export const spacing = {
  xs: '0.5rem',  // 8px
  sm: '0.75rem', // 12px
  md: '1rem',    // 16px
  lg: '1.5rem',  // 24px
  xl: '2rem',    // 32px
};

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
};
