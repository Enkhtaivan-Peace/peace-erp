export const edges = [
  {
    id: 'e1',
    source: 'auth',
    target: 'org',
    label: 'auth context',
  },
  {
    id: 'e2',
    source: 'org',
    target: 'hr',
    label: 'org structure',
  },
  {
    id: 'e3',
    source: 'hr',
    target: 'attendance',
    label: 'employee data',
  },
  {
    id: 'e4',
    source: 'org',
    target: 'db',
    label: 'data layer',
  },
];
