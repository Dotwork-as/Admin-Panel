"use client";

import { useMutation } from "@tanstack/react-query";
import { useForm, type UseFormReturn } from "react-hook-form";
import { toast } from "react-toastify";

import { useAuthService, type EmailLoginPayload } from "@/services";

import { getAuthErrorMessage } from "./lib/get-auth-error-message";

export interface EmailFormPresenter {
  form: UseFormReturn<EmailLoginPayload>;
  isSubmitting: boolean;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function useEmailFormPresenter(): EmailFormPresenter {
  const authService = useAuthService();

  const form = useForm<EmailLoginPayload>({
    defaultValues: { email: "", password: "", remember: true },
  });

  const mutation = useMutation({
    mutationFn: authService.loginWithEmail,
    onSuccess: (data) => toast.success(`Welcome back, ${data.user.name}`),
    onError: (err) =>
      toast.error(getAuthErrorMessage(err, "Could not sign you in. Check your credentials.")),
  });

  const onSubmit = form.handleSubmit((values) => mutation.mutate(values));

  return { form, isSubmitting: mutation.isPending, onSubmit };
}
