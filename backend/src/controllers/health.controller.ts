import { Controller, Get } from 'routing-controllers';
import { OpenAPI } from 'routing-controllers-openapi';

import { HttpException } from '@/exceptions/HttpException';
import { Public } from '@/middlewares/public.decorator';
import ApiService from '@/services/api.service';
import { logger } from '@/utils/logger';
import { isRedisReady } from '@/utils/redis';

// Version endpoint of the API gateway (WSO2) itself, resolved against API_BASE_URL. It proves
// the gateway is reachable and accepts this app's token without calling a subscribed API.
const GATEWAY_VERSION_URL = 'services/Version';

@Controller()
export class HealthController {
  private apiService = new ApiService();

  @Get('/health/up')
  @OpenAPI({ summary: 'Return health check' })
  @Public('Full chain health check - polled by infrastructure without a session')
  async up(): Promise<{ status: string }> {
    // Sessions and the API token live in Redis when it is configured, so the pod cannot serve without it.
    if (!isRedisReady()) {
      logger.error('Health check failed: Redis is not ready');
      throw new HttpException(503, 'Health check failed');
    }

    try {
      await this.apiService.get<unknown>({ url: GATEWAY_VERSION_URL });
    } catch (error: unknown) {
      logger.error('Error when doing health check:', error);
      throw new HttpException(503, 'Health check failed');
    }

    return { status: 'OK' };
  }
}
