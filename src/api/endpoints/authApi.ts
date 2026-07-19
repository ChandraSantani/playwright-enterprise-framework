import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApiClient } from '../clients/baseApiClient';
import { LoginRequest } from '../models/apiRequests';

export class AuthApi extends BaseApiClient {
  constructor(request: APIRequestContext, baseUrl?: string) {
    super(request, baseUrl);
  }

  /**
   * Perform Auth check via REST API
   */
  public async loginUser(credentials: LoginRequest): Promise<APIResponse> {
    return await this.post('/posts', { data: credentials });
  }

  /**
   * Perform User Registration via REST API
   */
  public async registerUser(userData: LoginRequest): Promise<APIResponse> {
    return await this.post('/users', { data: userData });
  }
}
