import { Injectable } from '@nestjs/common';

@Injectable()
export class PolicyEngineService {
  async evaluate(policy: any, context: any): Promise<boolean> {
    // Simple JSON rule evaluator (enterprise version can integrate OPA)
    if (!policy || !policy.condition) return true;

    const condition = policy.condition;

    if (condition.userId && condition.userId !== context.userId) {
      return false;
    }

    if (condition.role && !context.roles.includes(condition.role)) {
      return false;
    }

    if (condition.resource && condition.resource !== context.resource) {
      return false;
    }

    return true;
  }
}
