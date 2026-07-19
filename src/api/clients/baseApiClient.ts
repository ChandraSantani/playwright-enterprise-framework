import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { Logger } from '../../utils/logger';

export interface ApiOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
}

export class BaseApiClient {
  protected request: APIRequestContext;
  protected baseUrl: string;
  protected defaultHeaders: Record<string, string>;

  constructor(request: APIRequestContext, baseUrl = '') {
    this.request = request;
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    };
  }

  /**
   * Set dynamic Authorization token header
   */
  public setAuthToken(token: string): void {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  /**
   * HTTP GET Request
   */
  public async get(endpoint: string, options: ApiOptions = {}): Promise<APIResponse> {
    const url = this.buildUrl(endpoint);
    Logger.info(`[API GET] Requesting: ${url}`, 'BaseApiClient');
    const response = await this.request.get(url, {
      headers: { ...this.defaultHeaders, ...options.headers },
      params: options.params,
    });
    Logger.info(`[API GET] Status: ${response.status()} Body: ${await response.text()}`, 'BaseApiClient');
    return response;
  }

  /**
   * HTTP POST Request
   */
  public async post(endpoint: string, options: ApiOptions = {}): Promise<APIResponse> {
    const url = this.buildUrl(endpoint);
    Logger.info(`[API POST] Requesting: ${url}`, 'BaseApiClient');
    const response = await this.request.post(url, {
      headers: { ...this.defaultHeaders, ...options.headers },
      data: options.data,
      params: options.params,
    });
    Logger.info(`[API POST] Status: ${response.status()}`, 'BaseApiClient');
    return response;
  }

  /**
   * HTTP PUT Request
   */
  public async put(endpoint: string, options: ApiOptions = {}): Promise<APIResponse> {
    const url = this.buildUrl(endpoint);
    Logger.info(`[API PUT] Requesting: ${url}`, 'BaseApiClient');
    const response = await this.request.put(url, {
      headers: { ...this.defaultHeaders, ...options.headers },
      data: options.data,
      params: options.params,
    });
    Logger.info(`[API PUT] Status: ${response.status()}`, 'BaseApiClient');
    return response;
  }

  /**
   * HTTP DELETE Request
   */
  public async delete(endpoint: string, options: ApiOptions = {}): Promise<APIResponse> {
    const url = this.buildUrl(endpoint);
    Logger.info(`[API DELETE] Requesting: ${url}`, 'BaseApiClient');
    const response = await this.request.delete(url, {
      headers: { ...this.defaultHeaders, ...options.headers },
      params: options.params,
    });
    Logger.info(`[API DELETE] Status: ${response.status()}`, 'BaseApiClient');
    return response;
  }

  /**
   * Assert response status code
   */
  public async verifyStatusCode(response: APIResponse, expectedStatus: number): Promise<void> {
    expect(response.status(), `Expected status code ${expectedStatus} but got ${response.status()}`).toBe(expectedStatus);
  }

  private buildUrl(endpoint: string): string {
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint;
    }
    return `${this.baseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  }
}
