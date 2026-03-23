import React from 'react';
import ReactDOM from 'react-dom/client';
import { createTheme, ThemeProvider } from '@fluentui/react';
import { ErrorBoundary, ToastProvider } from './components';
import App from './App';
import './styles/index.css';

const cornerstoneTheme = createTheme({
  palette: {
    themePrimary: '#FA4616',
    themeLighterAlt: '#FFF7F5',
    themeLighter: '#FFDDD2',
    themeLight: '#FFBFAB',
    themeTertiary: '#FF8361',
    themeSecondary: '#FA5528',
    themeDarkAlt: '#E03D12',
    themeDark: '#BD330F',
    themeDarker: '#8B260B',
    neutralLighterAlt: '#F7F8FA',
    neutralLighter: '#F0F2F5',
    neutralLight: '#E8EBF0',
    neutralQuaternaryAlt: '#D2D8E0',
    neutralQuaternary: '#CAD0D9',
    neutralTertiaryAlt: '#C2C9D2',
    neutralTertiary: '#A0AEC0',
    neutralSecondary: '#718096',
    neutralPrimaryAlt: '#4A5568',
    neutralPrimary: '#2D3748',
    neutralDark: '#1A202C',
    black: '#171923',
    white: '#FFFFFF',
  },
  defaultFontStyle: {
    fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={cornerstoneTheme}>
      <ErrorBoundary>
        <ToastProvider>
          <div className="curation-app-root">
            <App />
          </div>
        </ToastProvider>
      </ErrorBoundary>
    </ThemeProvider>
  </React.StrictMode>
);
