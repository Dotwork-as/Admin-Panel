"use client";

import { Controller } from "react-hook-form";

import { Button, OtpInput, PhoneInput } from "@/components/ui";

import { usePhoneFormPresenter } from "./use-phone-form-presenter";

export function PhoneForm() {
  const presenter = usePhoneFormPresenter();

  if (presenter.stage === "phone") return <PhoneRequestView presenter={presenter} />;
  return <PhoneVerifyView presenter={presenter} />;
}

type Presenter = ReturnType<typeof usePhoneFormPresenter>;

function PhoneRequestView({ presenter }: { presenter: Presenter }) {
  const { phoneFormControl, phoneRules, phoneFieldError, isRequestingOtp, submitPhone } = presenter;

  return (
    <form onSubmit={submitPhone} className="flex flex-col gap-5" noValidate>
      <Controller
        control={phoneFormControl}
        name="phone"
        rules={phoneRules}
        render={({ field }) => (
          <PhoneInput
            label="Phone number"
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={phoneFieldError}
          />
        )}
      />

      <p className="text-xs text-zinc-500">
        We will send a one-time code to verify it&apos;s really you. Standard rates may apply.
      </p>

      <Button type="submit" size="lg" loading={isRequestingOtp} className="mt-2 w-full">
        Send verification code
      </Button>
    </form>
  );
}

function PhoneVerifyView({ presenter }: { presenter: Presenter }) {
  const {
    phone,
    otp,
    otpLength,
    setOtp,
    resendIn,
    isRequestingOtp,
    isVerifying,
    hasVerifyError,
    resend,
    verify,
    changeNumber,
  } = presenter;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-zinc-300">Enter the 6-digit code</span>
        <span className="text-xs text-zinc-500">
          Sent to <span className="text-zinc-300">{phone}</span>.{" "}
          <button
            type="button"
            onClick={changeNumber}
            className="underline-offset-2 transition-colors hover:text-fuchsia-300 hover:underline"
          >
            Change number
          </button>
        </span>
      </div>

      <OtpInput
        length={otpLength}
        value={otp}
        onChange={setOtp}
        onComplete={verify}
        disabled={isVerifying}
        error={hasVerifyError}
      />

      <div className="flex items-center justify-between text-xs text-zinc-500">
        <button
          type="button"
          disabled={resendIn > 0 || isRequestingOtp}
          onClick={resend}
          className="text-zinc-400 transition-colors hover:text-fuchsia-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-zinc-400"
        >
          {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
        </button>
        {isVerifying ? <span>Verifying…</span> : null}
      </div>

      <Button
        type="button"
        size="lg"
        loading={isVerifying}
        disabled={otp.length !== otpLength}
        onClick={verify}
        className="w-full"
      >
        Verify and sign in
      </Button>
    </div>
  );
}
