import type { User } from '@supabase/supabase-js';
import type { AuthUser } from '../../common/common.types';
import { UI_MESSAGES } from '../../constants/messages';
import { isSupabaseConfigured, supabase, SUPABASE_CONFIG_ERROR } from '../../lib/supabase';
import type {
  LoginCredentials,
  RegisterCredentials,
} from './auth.types';

function mapSupabaseUser(user: User): AuthUser {
  const metadataName =
    typeof user.user_metadata?.name === 'string'
      ? user.user_metadata.name.trim()
      : '';
  const fallbackName = user.email?.split('@')[0] || 'Pengguna';
  return {
    id: user.id,
    email: user.email || '',
    name: metadataName || fallbackName,
  };
}

export const authService = {
  async getSessionUser(): Promise<AuthUser | null> {
    if (!isSupabaseConfigured || !supabase) {
      return null;
    }
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session?.user) {
      return null;
    }
    return mapSupabaseUser(data.session.user);
  },

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error(SUPABASE_CONFIG_ERROR);
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email.trim(),
      password: credentials.password,
    });
    if (error || !data.user) {
      throw new Error(error?.message || UI_MESSAGES.AUTH.AUTH_FAILED);
    }
    if (data.session) {
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });
      if (sessionError) {
        throw new Error(sessionError.message);
      }
    }
    return mapSupabaseUser(data.user);
  },

  async register(credentials: RegisterCredentials): Promise<AuthUser> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error(SUPABASE_CONFIG_ERROR);
    }
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email.trim(),
      password: credentials.password,
      options: {
        data: {
          name: credentials.name?.trim() || '',
        },
      },
    });
    if (error || !data.user) {
      throw new Error(error?.message || UI_MESSAGES.AUTH.AUTH_FAILED);
    }
    if (data.session) {
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });
      if (sessionError) {
        throw new Error(sessionError.message);
      }
    }
    return mapSupabaseUser(data.user);
  },

  async logout(): Promise<void> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error(SUPABASE_CONFIG_ERROR);
    }
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },
};
