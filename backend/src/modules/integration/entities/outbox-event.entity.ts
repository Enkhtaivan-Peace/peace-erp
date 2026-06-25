import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'integration', name: 'outbox_events' })
export class OutboxEvent {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  eventType!: string;

  @Column({ type: 'jsonb' })
  payload: any;

  @Column({ default: false })
  published!: boolean;
}
