export const theme = {
  colors: {
    primary: '#1890ff',
    secondary: '#52c41a',
    background: '#141414',
    text: '#ffffff',
  },
  fonts: {
    family: 'Montserrat, sans-serif',
    sizes: {
      sm: '12px',
      md: '16px',
      lg: '20px',
    },
  },
  breakpoints: {
    xs: '480px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
    xxl: '1600px',
  },
}

export type Theme = typeof theme
