export interface AttendanceEngineInput {
  employeeId: string;
  workDate: string;
  checkIn?: Date;
  checkOut?: Date;
  shift: any;
}
