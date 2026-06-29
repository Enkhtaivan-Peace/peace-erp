import { Tabs, Stack, Group, Text, Button } from '@mantine/core';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  IconSitemap,
  IconGitBranch,
  IconDatabase,
  IconPlus,
} from '@tabler/icons-react';

export default function DiagramStudioLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const active =
    location.pathname.includes('system') ||
    location.pathname.includes('bpmn') ||
    location.pathname.includes('erd')
      ? location.pathname.split('/').pop()
      : 'system';

  return (
    <Stack gap="md">
      {/* ================= HEADER ================= */}
      <Group justify="space-between">
        <Text size="xl" fw={700}>
          Diagram Studio
        </Text>

        <Button
          leftSection={<IconPlus size={16} />}
          onClick={() => navigate('/diagrams/new')}
        >
          Create Diagram
        </Button>
      </Group>

      {/* ================= TABS ================= */}
      <Tabs value={active} onChange={(value) => navigate(`/diagrams/${value}`)}>
        <Tabs.List>
          <Tabs.Tab
            value="system-architect"
            leftSection={<IconSitemap size={16} />}
          >
            System Architecture
          </Tabs.Tab>

          <Tabs.Tab value="bpmn" leftSection={<IconGitBranch size={16} />}>
            BPMN
          </Tabs.Tab>

          <Tabs.Tab value="erd" leftSection={<IconDatabase size={16} />}>
            ERD
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>

      {/* ================= CONTENT ================= */}
      <Outlet />
    </Stack>
  );
}
