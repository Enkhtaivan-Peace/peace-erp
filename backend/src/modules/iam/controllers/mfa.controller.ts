import { Controller, Post, Body } from '@nestjs/common';
import { MfaService } from '../services/mfa.service';

@Controller('mfa')
export class MfaController {
  constructor(private mfaService: MfaService) {}

  @Post('setup')
  setup(@Body('userId') userId: string) {
    return this.mfaService.generateSecret(userId);
  }

  @Post('verify')
  verify(
    @Body()
    dto: {
      token: string;
      secret: string;
    },
  ) {
    return this.mfaService.verifyToken(dto.token, dto.secret);
  }
}
