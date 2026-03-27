import React from 'react';
import ReactDOM from 'react-dom';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { ErrorBoundary, ToastProvider } from './components';
import App from './App';
import './styles/index.css';

const theme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  colors: {
    brand: {
      50: '#FFF7F5',
      100: '#FFDDD2',
      200: '#FFBFAB',
      300: '#FF8361',
      400: '#FA5528',
      500: '#FA4616',  // primary
      600: '#E03D12',
      700: '#BD330F',
      800: '#8B260B',
      900: '#4A1204',
    },
  },
  fonts: {
    heading: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    body: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
});

ReactDOM.render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <ErrorBoundary>
        <ToastProvider>
          <div className="curation-app-root">
            <App />
          </div>
        </ToastProvider>
      </ErrorBoundary>
    </ChakraProvider>
  </React.StrictMode>,
  document.getElementById('root')
);
