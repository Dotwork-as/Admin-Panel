"use client";

import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { useForm, type Control, type RegisterOptions } from "react-hook-form";
import { toast } from "react-toastify";

import { useAuthService } from "@/services";

import { getAuthErrorMessage } from "./lib/get-auth-error-message";

export type PhoneFormStage = "phone" | "otp";

export interface PhoneRequestValues {
  phone: string;
}

const RESEND_SECONDS = 45;
const OTP_LENGTH = 6;

const PHONE_RULES: RegisterOptions<PhoneRequestValues, "phone"> = {
  required: "Phone number is required",
  pattern: {
    value: /^\+[1-9]\d{6,14}$/,
    message: "Enter a valid international phone number",
  },
};

export interface PhoneFormPresenter {
  stage: PhoneFormStage;
  phone: string;
  otp: string;
  setOtp: (value: string) => void;
  resendIn: number;
  phoneFormControl: Control<PhoneRequestValues>;
  phoneFieldError?: string;
  phoneRules: RegisterOptions<PhoneRequestValues, "phone">;
  isRequestingOtp: boolean;
  isVerifying: boolean;
  hasVerifyError: boolean;
  submitPhone: (event: React.FormEvent<HTMLFormElement>) => void;
  resend: () => void;
  verify: () => void;
  changeNumber: () => void;
  otpLength: number;
}

export function usePhoneFormPresenter(): PhoneFormPresenter {
  const authService = useAuthService();
  const [stage, setStage] = useState<PhoneFormStage>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [resendIn, setResendIn] = useState(0);

  const phoneForm = useForm<PhoneRequestValues>({
    defaultValues: { phone: "" },
    mode: "onSubmit",
  });

  const requestMutation = useMutation({
    mutationFn: authService.requestPhoneOtp,
    onSuccess: (_data, variables) => {
      setPhone(variables.phone);
      setStage("otp");
      setResendIn(RESEND_SECONDS);
      toast.success("Verification code sent");
    },
    onError: (err) =>
      toast.error(getAuthErrorMessage(err, "Could not send code. Try again in a moment.")),
  });

  const verifyMutation = useMutation({
    mutationFn: authService.verifyPhoneOtp,
    onSuccess: (data) => toast.success(`Welcome, ${data.user.name}`),
    onError: () => toast.error("Invalid or expired code"),
  });

  useEffect(() => {
    if (resendIn <= 0) return;
    const id = window.setInterval(() => setResendIn((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [resendIn]);

  const submitPhone = phoneForm.handleSubmit(({ phone: value }) =>
    requestMutation.mutate({ phone: value }),
  );

  const resend = useCallback(() => {
    if (!phone) return;
    requestMutation.mutate({ phone });
  }, [phone, requestMutation]);

  const verify = useCallback(() => {
    if (otp.length !== OTP_LENGTH) return;
    verifyMutation.mutate({ phone, code: otp });
  }, [otp, phone, verifyMutation]);

  const changeNumber = useCallback(() => {
    setStage("phone");
    setOtp("");
  }, []);

  return {
    stage,
    phone,
    otp,
    setOtp,
    resendIn,
    phoneFormControl: phoneForm.control,
    phoneFieldError: phoneForm.formState.errors.phone?.message,
    phoneRules: PHONE_RULES,
    isRequestingOtp: requestMutation.isPending,
    isVerifying: verifyMutation.isPending,
    hasVerifyError: verifyMutation.isError,
    submitPhone,
    resend,
    verify,
    changeNumber,
    otpLength: OTP_LENGTH,
  };
}
