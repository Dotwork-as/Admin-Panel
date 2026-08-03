"use client";

import { useCallback, useRef, useState, type ChangeEvent, type DragEvent } from "react";

interface UseFileInputParams {
  value: File[];
  onChange: (files: File[]) => void;
  multiple?: boolean;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function useFileInputPresenter({ value, onChange, multiple }: UseFileInputParams) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = useCallback(
    (incoming: FileList | null) => {
      if (!incoming || incoming.length === 0) return;
      const next = Array.from(incoming);
      onChange(multiple ? [...value, ...next] : next.slice(0, 1));
    },
    [multiple, onChange, value],
  );

  const handleSelect = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      addFiles(e.target.files);
      e.target.value = "";
    },
    [addFiles],
  );

  const openPicker = useCallback(() => inputRef.current?.click(), []);

  const remove = useCallback(
    (index: number) => onChange(value.filter((_, i) => i !== index)),
    [onChange, value],
  );

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles],
  );

  return {
    inputRef,
    dragging,
    handleSelect,
    openPicker,
    remove,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    formatBytes,
  };
}
