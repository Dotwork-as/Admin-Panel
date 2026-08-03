"use client";

import { useState } from "react";

export function usePasswordInputPresenter() {
  const [visible, setVisible] = useState(false);
  return {
    type: visible ? ("text" as const) : ("password" as const),
    visible,
    toggle: () => setVisible((v) => !v),
  };
}
