import { Tree } from '@mantine/core';
import { useGetTreeQuery } from '../../api/org.api';

export function OrgTree() {
  const { data, isLoading } = useGetTreeQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <Tree
      data={data ?? []}
      levelOffset={24}
      renderNode={({ node, elementProps }) => (
        <div {...elementProps}>{node.name}</div>
      )}
    />
  );
}
