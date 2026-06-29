import { Worker } from 'bullmq';
import { AttendanceEngineService } from '../attendace-record/attendance-engine.service';
import { ScheduleResolverService } from '../schedule-resolver/schedule-resolver.service';
import { AttendanceRecordRepository } from '../attendace-record/attendance-record.repository';

const engine = new AttendanceEngineService();
const resolver = new ScheduleResolverService();

const repo = new AttendanceRecordRepository(null as any);

export const AttendanceWorker = new Worker(
  'attendance-queue',
  async (job) => {
    const log = job.data;

    // 1. resolve schedule
    const shift = await resolver.resolve(log.employeeId, log.workDate);

    // 2. calculate
    const engineResult = engine.calculate({
      employeeId: log.employeeId,
      workDate: log.workDate,
      checkIn: log.checkIn,
      checkOut: log.checkOut,
      shift,
    });

    // 3. save DB
    const entity = repo.create(engineResult);
    await repo.save(entity);

    return engineResult;
  },
  {
    connection: {
      host: 'localhost',
      port: 6379,
    },
  },
);
