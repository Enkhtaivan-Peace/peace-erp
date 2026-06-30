import { useEffect } from 'react';
import { useGetTreeQuery } from '../api/org.api';
import { mapOrgTreeToFlow } from '../mapper/org.mapper';
import { useOrgUIStore } from '../store/org-ui.store';

export function useOrgDiagram() {
  const { data, isLoading } = useGetTreeQuery();

  const setFlow = useOrgUIStore((s) => s.setFlow);

  useEffect(() => {
    if (data) {
      const { nodes, edges } = mapOrgTreeToFlow(data);
      setFlow(nodes, edges);
    }
  }, [data]);

  return {
    nodes: useOrgUIStore((s) => s.flowNodes),
    edges: useOrgUIStore((s) => s.flowEdges),
    isLoading,
  };
}
