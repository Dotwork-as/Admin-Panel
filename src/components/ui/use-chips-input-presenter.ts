"use client";

import { useCallback, useMemo, useState, type ClipboardEvent, type KeyboardEvent } from "react";

/** The interactions that can commit the current draft into a chip. */
export type ChipAddTrigger = "enter" | "comma" | "space" | "tab" | "semicolon" | "blur" | "paste";

export const DEFAULT_CHIP_TRIGGERS: ChipAddTrigger[] = ["enter", "comma", "blur"];

const KEY_TRIGGERS: Record<string, ChipAddTrigger> = {
  Enter: "enter",
  ",": "comma",
  " ": "space",
  Tab: "tab",
  ";": "semicolon",
};

interface UseChipsInputParams {
  value: string[];
  onChange: (value: string[]) => void;
  max?: number;
  triggers?: ChipAddTrigger[];
}

export function useChipsInputPresenter({
  value,
  onChange,
  max,
  triggers = DEFAULT_CHIP_TRIGGERS,
}: UseChipsInputParams) {
  const [draft, setDraft] = useState("");
  const triggerSet = useMemo(() => new Set(triggers), [triggers]);

  // Split pasted/typed text on newlines plus any delimiter that is an active trigger,
  // so a single commit can yield multiple chips.
  const splitRegex = useMemo(() => {
    const chars = ["\\n", "\\r"];
    if (triggerSet.has("comma")) chars.push(",");
    if (triggerSet.has("semicolon")) chars.push(";");
    if (triggerSet.has("space")) chars.push("\\s");
    return new RegExp(`[${chars.join("")}]+`);
  }, [triggerSet]);

  const commit = useCallback(
    (raw: string) => {
      const parts = raw
        .split(splitRegex)
        .map((part) => part.trim())
        .filter(Boolean);

      if (parts.length > 0) {
        const next = [...value];
        for (const part of parts) {
          if (max !== undefined && next.length >= max) break;
          if (!next.includes(part)) next.push(part);
        }
        if (next.length !== value.length) onChange(next);
      }
      setDraft("");
    },
    [splitRegex, value, onChange, max],
  );

  const remove = useCallback(
    (tag: string) => onChange(value.filter((v) => v !== tag)),
    [onChange, value],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      const trigger = KEY_TRIGGERS[e.key];
      if (trigger && triggerSet.has(trigger)) {
        // Let Tab fall through to natural focus traversal when there's nothing to add.
        if (e.key === "Tab" && draft.trim() === "") return;
        e.preventDefault();
        commit(draft);
        return;
      }
      if (e.key === "Backspace" && draft === "" && value.length > 0) {
        onChange(value.slice(0, -1));
      }
    },
    [triggerSet, draft, commit, onChange, value],
  );

  const handleBlur = useCallback(() => {
    if (triggerSet.has("blur")) commit(draft);
  }, [triggerSet, commit, draft]);

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      if (!triggerSet.has("paste")) return;
      const text = e.clipboardData.getData("text");
      if (!text) return;
      e.preventDefault();
      commit(draft + text);
    },
    [triggerSet, commit, draft],
  );

  return { draft, setDraft, remove, handleKeyDown, handleBlur, handlePaste };
}
