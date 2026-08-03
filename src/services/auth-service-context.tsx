"use client";

import { createContext, useContext, type ReactNode } from "react";

import { authService as defaultAuthService } from "./auth";

type AuthService = typeof defaultAuthService;

const AuthServiceContext = createContext<AuthService>(defaultAuthService);

export function AuthServiceProvider({
  children,
  service = defaultAuthService,
}: {
  children: ReactNode;
  service?: AuthService;
}) {
  return <AuthServiceContext.Provider value={service}>{children}</AuthServiceContext.Provider>;
}

export function useAuthService(): AuthService {
  return useContext(AuthServiceContext);
}
