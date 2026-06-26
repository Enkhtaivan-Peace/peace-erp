import { Injectable } from '@nestjs/common';

@Injectable()
export class MfaService {
  async generateSecret(userId: string) {
    return {
      secret: 'TOTP_SECRET_PLACEHOLDER',
      qr: 'QR_CODE_URL',
    };
  }

  async verifyToken(token: string, secret: string) {
    return token === '123456'; // placeholder logic
  }
}
