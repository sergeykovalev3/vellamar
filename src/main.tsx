import '@fontsource-variable/manrope';
import '@fontsource/marcellus';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { HomePage } from './pages/HomePage';
import './styles/global.scss';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  {
    path: '/configurator',
    // the planner loads only when asked for; the current page stays until it is ready
    lazy: async () => ({ Component: (await import('./pages/ConfiguratorPage')).default }),
    HydrateFallback: () => null,
  },
]);

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
