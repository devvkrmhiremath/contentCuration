/**
 * SPFx Web Part Adapter
 *
 * This file provides the integration layer for embedding the Content Curation
 * React app inside a SharePoint Framework (SPFx) 1.22 web part.
 *
 * Usage in your SPFx web part's render() method:
 *
 * ```typescript
 * import { renderContentCuration, disposeContentCuration } from './spfx/SpfxAdapter';
 *
 * export default class ContentCurationWebPart extends BaseClientSideWebPart<IProps> {
 *   public render(): void {
 *     renderContentCuration(this.domElement, {
 *       webPartContext: this.context,
 *       apiBaseUrl: this.properties.apiBaseUrl,
 *     });
 *   }
 *
 *   protected onDispose(): void {
 *     disposeContentCuration(this.domElement);
 *   }
 * }
 * ```
 */

import React from 'react';
import ReactDOM from 'react-dom';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { ErrorBoundary, ToastProvider } from '../components';
import App from '../App';
import '../styles/index.css';

export interface IContentCurationProps {
  /** SPFx web part context (for Graph API, page context, etc.) */
  webPartContext?: unknown;
  /** Base URL for the RAG search API */
  apiBaseUrl?: string;
}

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

/**
 * Render the Content Curation app into a DOM element.
 * Uses React 17's ReactDOM.render, compatible with SPFx 1.21.
 * Call this from your SPFx web part's render() method.
 */
export function renderContentCuration(
  container: HTMLElement,
  _props?: IContentCurationProps
): void {
  ReactDOM.render(
    <ChakraProvider theme={theme}>
      <ErrorBoundary>
        <ToastProvider>
          <div className="curation-app-root">
            <App />
          </div>
        </ToastProvider>
      </ErrorBoundary>
    </ChakraProvider>,
    container
  );
}

/**
 * Unmount the Content Curation app from a DOM element.
 * Call this from your SPFx web part's onDispose() method.
 */
export function disposeContentCuration(container: HTMLElement): void {
  ReactDOM.unmountComponentAtNode(container);
}
