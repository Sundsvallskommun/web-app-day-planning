import { beforeEach, describe, expect, it, vi } from 'vitest';

const healthMocks = vi.hoisted(() => ({
  get: vi.fn(),
  isRedisReady: vi.fn(),
  logger: {
    error: vi.fn(),
  },
}));

vi.mock('@/services/api.service', () => ({
  default: class ApiServiceStub {
    public get = healthMocks.get;
  },
}));
vi.mock('@/utils/logger', () => ({ logger: healthMocks.logger }));
vi.mock('@/utils/redis', () => ({ isRedisReady: healthMocks.isRedisReady }));

import { HealthController } from './health.controller';

describe('HealthController', () => {
  beforeEach(() => {
    healthMocks.get.mockReset();
    healthMocks.isRedisReady.mockReset().mockReturnValue(true);
    healthMocks.logger.error.mockReset();
  });

  it('reports OK when Redis is ready and the gateway version endpoint answers', async () => {
    healthMocks.get.mockResolvedValue({ data: { version: 'gateway' }, message: 'success' });

    await expect(new HealthController().up()).resolves.toEqual({ status: 'OK' });

    expect(healthMocks.get).toHaveBeenCalledWith({ url: 'services/Version' });
  });

  it('reports unavailable without calling the gateway while Redis is reconnecting', async () => {
    healthMocks.isRedisReady.mockReturnValue(false);

    await expect(new HealthController().up()).rejects.toMatchObject({
      message: 'Health check failed',
      status: 503,
    });

    expect(healthMocks.get).not.toHaveBeenCalled();
    expect(healthMocks.logger.error).toHaveBeenCalledWith('Health check failed: Redis is not ready');
  });

  it('reports unavailable when the gateway version endpoint fails', async () => {
    const gatewayError = new Error('gateway unavailable');
    healthMocks.get.mockRejectedValue(gatewayError);

    await expect(new HealthController().up()).rejects.toMatchObject({
      message: 'Health check failed',
      status: 503,
    });

    expect(healthMocks.logger.error).toHaveBeenCalledWith('Error when doing health check:', gatewayError);
  });
});
