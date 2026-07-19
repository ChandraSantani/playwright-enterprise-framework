import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApiClient } from '../clients/baseApiClient';
import { CreateUserRequest, UpdateUserRequest } from '../models/apiRequests';

export class UserApi extends BaseApiClient {
  constructor(request: APIRequestContext, baseUrl?: string) {
    super(request, baseUrl);
  }

  /**
   * Get list of users
   */
  public async getUsers(): Promise<APIResponse> {
    return await this.get('/users');
  }

  /**
   * Get single user by ID
   */
  public async getUserById(id: number | string): Promise<APIResponse> {
    return await this.get(`/users/${id}`);
  }

  /**
   * Create a new user record
   */
  public async createUser(userData: CreateUserRequest): Promise<APIResponse> {
    return await this.post('/users', { data: userData });
  }

  /**
   * Update existing user record
   */
  public async updateUser(id: number | string, userData: UpdateUserRequest): Promise<APIResponse> {
    return await this.put(`/users/${id}`, { data: userData });
  }

  /**
   * Delete user record
   */
  public async deleteUser(id: number | string): Promise<APIResponse> {
    return await this.delete(`/users/${id}`);
  }
}
