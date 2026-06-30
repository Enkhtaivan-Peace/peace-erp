export class CreateOrganizationDto {
  code!: string;
  name!: string;
  legalName?: string;
  registrationNo?: string;
  taxNo?: string;
  parentId?: string;
  organizationTypeId!: string;
}
