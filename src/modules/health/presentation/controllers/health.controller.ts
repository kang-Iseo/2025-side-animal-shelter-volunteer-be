import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { HealthService } from '../../application/services/health.service';

@ApiTags('Health')
@Controller()
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Hello World', description: '서버 기동 확인용 엔드포인트' })
  @ApiOkResponse({ description: 'Hello World 문자열' })
  getHello(): string {
    return this.healthService.getHello();
  }

  @Get('health')
  @ApiOperation({ summary: 'Health check', description: '서버 및 DB 연결 상태 확인' })
  @ApiOkResponse({
    description: '헬스체크 결과',
    schema: {
      example: {
        status: 'ok',
        database: 'connected',
        timestamp: '2026-08-17T14:33:36.786Z',
      },
    },
  })
  getHealth() {
    return this.healthService.getHealth();
  }
}
