import { Queue } from 'bullmq';

export const AttendanceQueue = new Queue('attendance-queue', {
  connection: {
    host: 'localhost',
    port: 6379,
  },
});
