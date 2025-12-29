export interface User {
  id?: string;
  email: string;
  name?: string;
  picture?: string; // Google OAuth provides 'picture' not 'avatar'
  currency?: string;
  createdAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}
