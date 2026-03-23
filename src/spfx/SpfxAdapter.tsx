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
import ReactDOM from 'react-dom/client';
import { createTheme, ThemeProvider } from '@fluentui/react';
import { ErrorBoundary, ToastProvider } from '../components';
import App from '../App';
import '../styles/index.css';

export interface IContentCurationProps {
  /** SPFx web part context (for Graph API, page context, etc.) */
  webPartContext?: unknown;
  /** Base URL for the RAG search API */
  apiBaseUrl?: string;
}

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

// Store roots for proper disposal
const roots = new WeakMap<Element, ReactDOM.Root>();

/**
 * Render the Content Curation app into a DOM element.
 * Call this from your SPFx web part's render() method.
 */
export function renderContentCuration(
  container: HTMLElement,
  _props?: IContentCurationProps
): void {
  let root = roots.get(container);
  if (!root) {
    root = ReactDOM.createRoot(container);
    roots.set(container, root);
  }

  root.render(
    <ThemeProvider theme={cornerstoneTheme}>
      <ErrorBoundary>
        <ToastProvider>
          <div className="curation-app-root">
            <App />
          </div>
        </ToastProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

/**
 * Unmount the Content Curation app from a DOM element.
 * Call this from your SPFx web part's onDispose() method.
 */
export function disposeContentCuration(container: HTMLElement): void {
  const root = roots.get(container);
  if (root) {
    root.unmount();
    roots.delete(container);
  }
}
