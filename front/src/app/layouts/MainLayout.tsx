import { AppShell, Burger, Group, Text, NavLink } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  IconDashboard,
  IconUsers,
  IconBuilding,
  IconSitemap,
  IconDeviceDesktopAnalytics,
} from '@tabler/icons-react';

const navItems = [
  { label: 'Dashboard', icon: IconDashboard, path: '/dashboard' },
  { label: 'IAM', icon: IconUsers, path: '/iam/users' },
  { label: 'Organization', icon: IconBuilding, path: '/org' },
  { label: 'HR', icon: IconDeviceDesktopAnalytics, path: '/hr' },
  { label: 'diagrams', icon: IconSitemap, path: '/diagrams' },
];

export default function MainLayout() {
  const [opened, { toggle }] = useDisclosure(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 260,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      {/* ================= HEADER ================= */}
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <Text fw={700}>Peace ERP</Text>
          </Group>

          <Group gap="sm">
            <Text size="sm" c="dimmed">
              Enterprise System
            </Text>
          </Group>
        </Group>
      </AppShell.Header>

      {/* ================= SIDEBAR ================= */}
      <AppShell.Navbar p="md">
        {navItems.map((item) => {
          const active = location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              label={item.label}
              leftSection={<item.icon size={18} />}
              active={active}
              onClick={() => navigate(item.path)}
              variant={active ? 'filled' : 'subtle'}
              style={{ marginBottom: 6 }}
            />
          );
        })}
      </AppShell.Navbar>

      {/* ================= MAIN CONTENT ================= */}
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
