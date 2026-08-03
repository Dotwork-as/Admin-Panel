import { api } from "@/lib";

export interface LoginResponse {
  token: string;
  user: { id: string; email: string; name: string };
}

export interface EmailLoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

export interface PhoneRequestPayload {
  phone: string;
}

export interface PhoneVerifyPayload {
  phone: string;
  code: string;
}

export const authService = {
  loginWithEmail: async (payload: EmailLoginPayload) => {
    const { data } = await api.post<LoginResponse>("/auth/login", payload);
    return data;
  },

  requestPhoneOtp: async (payload: PhoneRequestPayload) => {
    const { data } = await api.post<{ expiresInSeconds: number }>("/auth/otp/request", payload);
    return data;
  },

  verifyPhoneOtp: async (payload: PhoneVerifyPayload) => {
    const { data } = await api.post<LoginResponse>("/auth/otp/verify", payload);
    return data;
  },
};
