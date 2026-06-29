import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '../app/layouts/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import DiagramListPage from '../pages/diagrams/DiagramListPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      // ================= DASHBOARD =================
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
    ],
  },
]);
