"use client";

import { useRouter } from "next/navigation";
import { useForm, type UseFormReturn } from "react-hook-form";
import { toast } from "react-toastify";

import type { ComponentStatus, ComponentVisibility } from "./data";

export interface CreateComponentValues {
  name: string;
  slug: string;
  category: string;
  status: ComponentStatus;
  visibility: ComponentVisibility;
  version: string;
  maintainers: number;
  adoptionTarget: number;
  accentColor: string;
  releaseDate: string;
  description: string;
  frameworks: string[];
  tags: string[];
  thumbnails: File[];
  isPublished: boolean;
  acceptGuidelines: boolean;
}

export interface CreateComponentFormPresenter {
  form: UseFormReturn<CreateComponentValues>;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isSubmitting: boolean;
  goBack: () => void;
  handleReset: () => void;
}

const DEFAULT_VALUES: CreateComponentValues = {
  name: "",
  slug: "",
  category: "",
  status: "beta",
  visibility: "internal",
  version: "0.1.0",
  maintainers: 1,
  adoptionTarget: 50,
  accentColor: "#d946ef",
  releaseDate: "",
  description: "",
  frameworks: [],
  tags: [],
  thumbnails: [],
  isPublished: false,
  acceptGuidelines: false,
};

export function useCreateComponentFormPresenter(): CreateComponentFormPresenter {
  const router = useRouter();
  const form = useForm<CreateComponentValues>({
    defaultValues: DEFAULT_VALUES,
    mode: "onBlur",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    // Simulated persistence — replace with a real service call.
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast.success(`Component “${values.name}” created`);
    router.push("/design-system");
  });

  const goBack = () => router.push("/design-system");
  const handleReset = () => form.reset(DEFAULT_VALUES);

  return {
    form,
    onSubmit,
    isSubmitting: form.formState.isSubmitting,
    goBack,
    handleReset,
  };
}
