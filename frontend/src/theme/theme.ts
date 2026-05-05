import createCache from '@emotion/cache';
import { createTheme } from '@mui/material/styles';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';

export function createEmotionCache(direction: 'rtl' | 'ltr') {
  return createCache({
    key: direction === 'rtl' ? 'mui-rtl' : 'mui',
    stylisPlugins: direction === 'rtl' ? [prefixer, rtlPlugin] : []
  });
}

export function createAppTheme(direction: 'rtl' | 'ltr', mode: 'light' | 'dark') {
  return createTheme({
    direction,
    palette: {
      mode,
      primary: { main: '#6D35F2', light: '#8E6CFF', dark: '#3D1E9C' },
      secondary: { main: '#00B8D9', light: '#61E7FF', dark: '#007A99' },
      success: { main: '#27C46B' },
      warning: { main: '#FFB020' },
      error: { main: '#EF476F' },
      background: {
        default: mode === 'dark' ? '#08112A' : '#F5F7FE',
        paper: mode === 'dark' ? '#101A3A' : '#FFFFFF'
      },
      text: {
        primary: mode === 'dark' ? '#F8FAFF' : '#10183F',
        secondary: mode === 'dark' ? '#AAB5D6' : '#5F6C91'
      }
    },
    typography: {
      fontFamily: 'Rubik, Arial, sans-serif',
      h1: { fontWeight: 800, letterSpacing: 0 },
      h2: { fontWeight: 800, letterSpacing: 0 },
      h3: { fontWeight: 800, letterSpacing: 0 },
      h4: { fontWeight: 800, letterSpacing: 0 },
      h5: { fontWeight: 800, letterSpacing: 0 },
      h6: { fontWeight: 700, letterSpacing: 0 },
      button: { fontWeight: 700, textTransform: 'none', letterSpacing: 0 }
    },
    shape: { borderRadius: 8 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 12, minHeight: 44 }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: { borderRadius: 18, boxShadow: '0 18px 50px rgba(22, 30, 84, 0.10)' }
        }
      },
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            minHeight: '100vh',
            background:
              mode === 'dark'
                ? 'linear-gradient(135deg, #08112A 0%, #101A3A 100%)'
                : 'linear-gradient(135deg, #EEF3FF 0%, #F9FBFF 100%)'
          },
          '*:focus-visible': {
            outline: '3px solid #00B8D9',
            outlineOffset: 2
          }
        }
      }
    }
  });
}
