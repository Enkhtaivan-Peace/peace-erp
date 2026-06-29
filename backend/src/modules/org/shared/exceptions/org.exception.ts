export class OrgException extends Error {
  constructor(message: string) {
    super(message);
  }
}

export class OrgUnitNotFoundException extends OrgException {}
export class OrganizationNotFoundException extends OrgException {}
export class InvalidOrgHierarchyException extends OrgException {}
