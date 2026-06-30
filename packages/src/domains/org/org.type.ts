import { OrgNode } from './org.dto';

export interface OrgTreeNode extends OrgNode {
  children: OrgTreeNode[];
}
