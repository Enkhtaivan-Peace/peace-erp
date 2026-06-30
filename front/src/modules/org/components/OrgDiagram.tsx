import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';
import { useOrgDiagram } from '../hooks/useOrgDiagram';

export function OrgDiagram() {
  const { nodes, edges, isLoading } = useOrgDiagram();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div style={{ height: '85vh' }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
