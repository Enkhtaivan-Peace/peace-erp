import { Controller, Post, Body, Param } from '@nestjs/common';
import { ApiKeyService } from '../services/apiKey.service';

@Controller('api-keys')
export class ApiKeyController {
  constructor(private apiKeyService: ApiKeyService) {}

  @Post()
  create(@Body() dto: { name: string }) {
    return this.apiKeyService.create(dto.name);
  }

  @Post(':id/revoke')
  revoke(@Param('id') id: string) {
    return this.apiKeyService.revoke(id);
  }
}
