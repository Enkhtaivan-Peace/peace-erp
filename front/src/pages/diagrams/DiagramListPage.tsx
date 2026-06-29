import { Tabs, Card, Group, Button, Text, Stack } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import {
  IconSitemap,
  IconGitBranch,
  IconDatabase,
  IconPlus,
} from '@tabler/icons-react';

export default function DiagramListPage() {
  const navigate = useNavigate();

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
      <Tabs defaultValue="system">
        <Tabs.List>
          {/* SYSTEM ARCHITECTURE */}
          <Tabs.Tab value="system" leftSection={<IconSitemap size={16} />}>
            System Architecture
          </Tabs.Tab>

          {/* BPMN */}
          <Tabs.Tab value="bpmn" leftSection={<IconGitBranch size={16} />}>
            BPMN
          </Tabs.Tab>

          {/* ERD */}
          <Tabs.Tab value="erd" leftSection={<IconDatabase size={16} />}>
            ERD
          </Tabs.Tab>
        </Tabs.List>

        {/* ================= SYSTEM ARCHITECTURE ================= */}
        <Tabs.Panel value="system" pt="md">
          <Card withBorder shadow="sm" radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text fw={600}>ERP System Architecture</Text>
                <Text size="sm" c="dimmed">
                  IAM · HR · Org · Attendance services map
                </Text>
              </div>

              <Group>
                <Button
                  variant="light"
                  onClick={() => navigate('/diagrams/system-architect')}
                >
                  View
                </Button>

                <Button
                  variant="default"
                  onClick={() => navigate('/diagrams/system/edit')}
                >
                  Edit
                </Button>
              </Group>
            </Group>
          </Card>
        </Tabs.Panel>

        {/* ================= BPMN ================= */}
        <Tabs.Panel value="bpmn" pt="md">
          <Card withBorder shadow="sm" radius="md" p="md">
            <Text fw={600}>Business Process Model (BPMN)</Text>
            <Text size="sm" c="dimmed">
              Leave approval, onboarding, payroll workflow
            </Text>

            <Group mt="md">
              <Button variant="light">View</Button>
              <Button variant="default">Edit</Button>
            </Group>
          </Card>
        </Tabs.Panel>

        {/* ================= ERD ================= */}
        <Tabs.Panel value="erd" pt="md">
          <Card withBorder shadow="sm" radius="md" p="md">
            <Text fw={600}>Entity Relationship Diagram</Text>
            <Text size="sm" c="dimmed">
              Users, Roles, Org units, HR tables relationships
            </Text>

            <Group mt="md">
              <Button variant="light">View</Button>
              <Button variant="default">Edit</Button>
            </Group>
          </Card>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
