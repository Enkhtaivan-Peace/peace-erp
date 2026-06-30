import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import * as ReactDOM from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import App from './app/app';
// Global styles
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import './styles/styles.css';
import { Notifications } from '@mantine/notifications';
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <StrictMode>
    <BrowserRouter>
      <MantineProvider
        theme={{
          primaryColor: 'blue',
          fontFamily: 'Inter, sans-serif',
          defaultRadius: 'md',
          headings: {
            fontFamily: 'Inter, sans-serif',
          },
        }}
        withGlobalClasses
      >
        <Notifications position="top-right" />
        <App />
      </MantineProvider>
    </BrowserRouter>
  </StrictMode>,
);
