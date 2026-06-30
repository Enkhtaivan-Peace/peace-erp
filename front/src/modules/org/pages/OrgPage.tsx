import { Tabs } from '@mantine/core';
import { OrgDiagram } from '../components/OrgDiagram';
import { OrgTree } from '../components/OrgTree';

export default function OrgPage() {
  return (
    <Tabs defaultValue="diagram">
      <Tabs.List>
        <Tabs.Tab value="diagram">Diagram</Tabs.Tab>
        <Tabs.Tab value="tree">Tree</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="diagram">
        <OrgDiagram />
      </Tabs.Panel>

      <Tabs.Panel value="tree">
        <OrgTree />
      </Tabs.Panel>
    </Tabs>
  );
}
