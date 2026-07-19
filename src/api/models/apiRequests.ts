export interface LoginRequest {
  username?: string;
  email: string;
  password?: string;
}

export interface CreateUserRequest {
  name: string;
  username: string;
  email: string;
}

export interface UpdateUserRequest {
  name: string;
  username: string;
  email: string;
}
