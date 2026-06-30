import type { OrgTree } from '@peace/contracts/org';

export function mapOrgTreeToFlow(tree: OrgTree) {
  const nodes: any[] = [];
  const edges: any[] = [];

  const traverse = (node: any, parentId?: string, depth = 0) => {
    nodes.push({
      id: node.id,
      data: { label: node.name },
      position: { x: depth * 200, y: Math.random() * 400 },
    });

    if (parentId) {
      edges.push({
        id: `${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
      });
    }

    node.children?.forEach((child: any) => traverse(child, node.id, depth + 1));
  };

  tree.forEach((root) => traverse(root));

  return { nodes, edges };
}
