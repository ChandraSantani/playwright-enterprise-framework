export interface LoginSuccessResponse {
  token: string;
}

export interface LoginErrorResponse {
  error: string;
}

export interface UserItem {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
}

export interface SingleUserResponse {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface CreateUserResponse {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface UpdateUserResponse {
  id: number;
  name: string;
  username: string;
  email: string;
}
