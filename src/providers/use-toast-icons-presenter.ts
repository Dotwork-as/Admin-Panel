"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/hooks";

export function useSuccessIconPresenter() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const checkRef = useRef<SVGPathElement>(null);
  const sparkleRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useGSAP(
    () => {
      const sparkles = sparkleRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      const tl = gsap.timeline();

      tl.fromTo(
        rootRef.current,
        { scale: 0.3, opacity: 0, rotate: -20 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.45, ease: "back.out(2.4)" },
      )
        .to(ringRef.current, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, "-=0.2")
        .to(checkRef.current, { strokeDashoffset: 0, duration: 0.35, ease: "power2.out" }, "-=0.2")
        .to(
          sparkles,
          {
            opacity: 1,
            scale: 1,
            x: (i) => Math.cos((i * 60 * Math.PI) / 180) * 22,
            y: (i) => Math.sin((i * 60 * Math.PI) / 180) * 22,
            duration: 0.55,
            ease: "power3.out",
            stagger: 0.02,
          },
          "-=0.1",
        )
        .to(
          sparkles,
          { opacity: 0, scale: 0, duration: 0.45, ease: "power2.in", stagger: 0.02 },
          "-=0.15",
        );
    },
    { scope: rootRef },
  );

  return { rootRef, ringRef, checkRef, sparkleRefs };
}

export function useErrorIconPresenter() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const line1Ref = useRef<SVGLineElement>(null);
  const line2Ref = useRef<SVGLineElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.fromTo(
        rootRef.current,
        { scale: 0.3, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.2)" },
      )
        .to(ringRef.current, { strokeDashoffset: 0, duration: 0.45, ease: "power2.out" }, "-=0.2")
        .to(
          [line1Ref.current, line2Ref.current],
          { strokeDashoffset: 0, duration: 0.3, ease: "power2.out", stagger: 0.06 },
          "-=0.2",
        )
        .to(rootRef.current, {
          x: -4,
          duration: 0.06,
          repeat: 5,
          yoyo: true,
          ease: "power1.inOut",
        })
        .set(rootRef.current, { x: 0 });
    },
    { scope: rootRef },
  );

  return { rootRef, ringRef, line1Ref, line2Ref };
}

export function useWarningIconPresenter() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const triangleRef = useRef<SVGPathElement>(null);
  const stemRef = useRef<SVGLineElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.fromTo(
        rootRef.current,
        { scale: 0.3, opacity: 0, rotate: -10 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.4, ease: "back.out(2.2)" },
      )
        .to(
          triangleRef.current,
          { strokeDashoffset: 0, duration: 0.55, ease: "power2.out" },
          "-=0.2",
        )
        .fromTo(
          stemRef.current,
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.25,
            ease: "power2.out",
            transformOrigin: "center top",
          },
          "-=0.15",
        )
        .fromTo(
          dotRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2.5)" },
          "-=0.05",
        )
        .to(rootRef.current, {
          scale: 1.08,
          duration: 0.35,
          repeat: 2,
          yoyo: true,
          ease: "sine.inOut",
        });
    },
    { scope: rootRef },
  );

  return { rootRef, triangleRef, stemRef, dotRef };
}

export function useInfoIconPresenter() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const stemRef = useRef<SVGLineElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.fromTo(
        rootRef.current,
        { scale: 0.3, opacity: 0, rotate: 30 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.45, ease: "back.out(2.4)" },
      )
        .to(ringRef.current, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, "-=0.2")
        .fromTo(
          dotRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2.5)" },
          "-=0.2",
        )
        .fromTo(
          stemRef.current,
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
            transformOrigin: "center top",
          },
          "-=0.1",
        );
    },
    { scope: rootRef },
  );

  return { rootRef, ringRef, stemRef, dotRef };
}
