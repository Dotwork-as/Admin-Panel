"use client";

import { useCallback, useRef, useState, type RefObject } from "react";

import { gsap, useGSAP } from "@/hooks";

export type AuthMethod = "email" | "phone";

const AUTH_METHODS: readonly AuthMethod[] = ["email", "phone"];

function isAuthMethod(value: string): value is AuthMethod {
  return (AUTH_METHODS as readonly string[]).includes(value);
}

export interface LoginCardPresenter {
  method: AuthMethod;
  onMethodChange: (value: string) => void;
  rootRef: RefObject<HTMLDivElement | null>;
  formRef: RefObject<HTMLDivElement | null>;
}

export function useLoginCardPresenter(): LoginCardPresenter {
  const [method, setMethod] = useState<AuthMethod>("email");
  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".auth-stagger", { opacity: 0, y: 20 });
      gsap.to(".auth-stagger", {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.1,
      });
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      if (!formRef.current) return;
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
      );
    },
    { dependencies: [method] },
  );

  const onMethodChange = useCallback((value: string) => {
    if (isAuthMethod(value)) setMethod(value);
  }, []);

  return { method, onMethodChange, rootRef, formRef };
}
