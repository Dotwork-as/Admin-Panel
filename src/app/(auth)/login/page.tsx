import type { Metadata } from "next";

import { LoginCard } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign in · Next Panel",
  description: "Access the internal company panel.",
};

export default function LoginPage() {
  return <LoginCard />;
}
