import { Injectable } from '@nestjs/common';

@Injectable()
export class IamAuditService {
  async log(event: string, payload: any) {
    // future: outbox_events or kafka publish
    console.log(`[IAM AUDIT] ${event}`, payload);
  }

  async loginSuccess(userId: string) {
    return this.log('iam.login.success', { userId });
  }

  async loginFailed(email: string) {
    return this.log('iam.login.failed', { email });
  }

  async permissionCheck(userId: string, permission: string) {
    return this.log('iam.permission.check', { userId, permission });
  }
}
