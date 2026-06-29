export class CreateEmployeeDto {
  userId!: string;
  employeeCode!: string;

  firstName!: string;
  lastName!: string;

  orgUnitId!: string; // 🔥 CHANGED
  positionId!: string;

  managerId?: string;
}
