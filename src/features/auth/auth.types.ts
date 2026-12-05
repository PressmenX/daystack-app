export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name?: string;
  email: string;
  password: string;
}

export type RegisterResult =
  | { status: 'authenticated'; user: import('../../common/common.types').AuthUser }
  | { status: 'confirmation-required' }
  | { status: 'failed' };
