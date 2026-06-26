import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class IamEventService {
  constructor(private emitter: EventEmitter2) {}

  emit(event: string, payload: any) {
    this.emitter.emit(event, payload);
  }
}
