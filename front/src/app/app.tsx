// Router

// Global styles
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import DiagramListPage from '../pages/diagrams/DiagramListPage';
import ArchitectureDiagram from '../diagrams/architectureDiagram/ArchitectureDiagram';
import DiagramStudioLayout from '../pages/diagrams/DiagramStudioLayout';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* DASHBOARD */}
        <Route index element={<DashboardPage />} />
        <Route path="dashboard" element={<DashboardPage />} />

        {/* DIAGRAMS */}
        <Route path="diagrams">
          <Route index element={<DiagramListPage />} />
        </Route>
        <Route
          path="diagrams/system-architect"
          element={<DiagramStudioLayout />}
        >
          <Route index element={<ArchitectureDiagram />} />
          <Route path="system" element={<ArchitectureDiagram />} />
        </Route>
      </Route>
    </Routes>
  );
}
