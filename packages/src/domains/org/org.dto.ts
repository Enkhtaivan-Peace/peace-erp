export type OrgNodeId = string;

export type OrgNodeType =
  | 'ROOT'
  | 'COMPANY'
  | 'DEPARTMENT'
  | 'TEAM'
  | 'POSITION';

export interface OrgNode {
  id: OrgNodeId;

  name: string;

  type: OrgNodeType;

  parentId: OrgNodeId | null;

  path: string; // e.g. "root/finance/accounting"

  level: number;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
}

export interface CreateOrgDto {
  name: string;

  type: OrgNodeType;

  parentId?: OrgNodeId | null;
}

export interface UpdateOrgDto {
  name?: string;

  type?: OrgNodeType;

  parentId?: OrgNodeId | null;

  isActive?: boolean;
}

export interface MoveOrgNodeDto {
  id: OrgNodeId;

  newParentId: OrgNodeId | null;
}
