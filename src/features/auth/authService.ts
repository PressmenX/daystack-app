import type { AuthError, User } from "@supabase/supabase-js";
import type { AuthUser } from "../../common/common.types";
import { UI_MESSAGES } from "../../constants/messages";
import { getSupabaseClient, supabase } from "../../lib/supabase";
import type {
  LoginCredentials,
  RegisterCredentials,
  RegisterResult,
} from "./auth.types";

function mapSupabaseUser(user: User): AuthUser {
  const metadataName =
    typeof user.user_metadata?.name === "string"
      ? user.user_metadata.name.trim()
      : "";
  const fallbackName = user.email?.split("@")[0] || "Pengguna";
  return {
    id: user.id,
    email: user.email || "",
    name: metadataName || fallbackName,
  };
}

function getLoginErrorMessage(error: AuthError | null): string {
  if (!error) {
    return UI_MESSAGES.AUTH.AUTH_FAILED;
  }

  const errorDetails = `${error.code ?? ""} ${error.message}`;
  if (
    error.code === "invalid_credentials" ||
    /invalid\s+(?:(?:login|user)\s+)?credentials?/i.test(errorDetails)
  ) {
    return UI_MESSAGES.AUTH.INVALID_CREDENTIALS;
  }

  return error.message || UI_MESSAGES.AUTH.AUTH_FAILED;
}

function getRegisterErrorMessage(error: AuthError | null): string {
  if (!error) {
    return UI_MESSAGES.AUTH.AUTH_FAILED;
  }

  if (
    error.code === "user_already_exists" ||
    error.code === "email_exists" ||
    /user already registered|email (?:already )?(?:exists|is already in use)/i.test(
      error.message,
    )
  ) {
    return UI_MESSAGES.AUTH.EMAIL_ALREADY_REGISTERED;
  }

  return error.message || UI_MESSAGES.AUTH.AUTH_FAILED;
}

export const authService = {
  async getSessionUser(): Promise<AuthUser | null> {
    if (!supabase) {
      return null;
    }
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session?.user) {
      return null;
    }
    return mapSupabaseUser(data.session.user);
  },

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({
      email: credentials.email.trim(),
      password: credentials.password,
    });
    if (error || !data.user) {
      throw new Error(getLoginErrorMessage(error));
    }
    if (data.session) {
      const { error: sessionError } = await client.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });
      if (sessionError) {
        throw new Error(sessionError.message);
      }
    }
    return mapSupabaseUser(data.user);
  },

  async register(credentials: RegisterCredentials): Promise<RegisterResult> {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signUp({
      email: credentials.email.trim(),
      password: credentials.password,
      options: {
        data: {
          name: credentials.name?.trim() || "",
        },
      },
    });
    if (error || !data.user) {
      throw new Error(getRegisterErrorMessage(error));
    }
    if (data.user.identities?.length === 0) {
      throw new Error(UI_MESSAGES.AUTH.EMAIL_ALREADY_REGISTERED);
    }
    if (!data.session) {
      return { status: "confirmation-required" };
    }

    const { error: sessionError } = await client.auth.setSession({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
    });
    if (sessionError) {
      throw new Error(sessionError.message);
    }
    return { status: "authenticated", user: mapSupabaseUser(data.user) };
  },

  async logout(): Promise<void> {
    const client = getSupabaseClient();
    const { error } = await client.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },
};
