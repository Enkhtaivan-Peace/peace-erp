export class ProcessAttendanceDto {
  deviceLog: {
    employeeId: string;
    workDate: string;
    checkIn?: Date;
    checkOut?: Date;
  };

  shift: any;
}
