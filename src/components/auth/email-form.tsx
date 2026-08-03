"use client";

import Link from "next/link";

import { Button, Input, PasswordInput } from "@/components/ui";

import { useEmailFormPresenter } from "./use-email-form-presenter";

export function EmailForm() {
  const { form, isSubmitting, onSubmit } = useEmailFormPresenter();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <Input
        label="Work email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        error={errors.email?.message}
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Enter a valid email address",
          },
        })}
      />

      <div className="flex flex-col gap-2">
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "At least 6 characters" },
          })}
        />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-zinc-400">
            <input
              type="checkbox"
              className="size-4 rounded border-white/20 bg-white/10 accent-fuchsia-500"
              {...register("remember")}
            />
            Keep me signed in
          </label>
          <Link
            href="/forgot-password"
            className="text-zinc-400 transition-colors hover:text-fuchsia-300"
          >
            Forgot password?
          </Link>
        </div>
      </div>

      <Button type="submit" size="lg" loading={isSubmitting} className="mt-2 w-full">
        Sign in
      </Button>
    </form>
  );
}
