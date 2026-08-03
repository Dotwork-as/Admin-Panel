"use client";

import { Controller } from "react-hook-form";

import {
  Button,
  Checkbox,
  ChipsInput,
  Field,
  FileInput,
  Input,
  MultiSelect,
  RadioGroup,
  Select,
  Switch,
  Textarea,
} from "@/components/ui";

import { CATEGORY_OPTIONS, FRAMEWORK_OPTIONS, STATUS_OPTIONS, VISIBILITY_OPTIONS } from "./data";
import { useCreateComponentFormPresenter } from "./use-create-component-form-presenter";

const SEMVER_PATTERN = /^\d+\.\d+\.\d+$/;

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl focus-within:z-20">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <p className="text-sm text-zinc-500">{description}</p>
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}

export function CreateComponentForm() {
  const { form, onSubmit, isSubmitting, goBack, handleReset } = useCreateComponentFormPresenter();
  const {
    register,
    control,
    formState: { errors },
  } = form;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6" noValidate>
      <FormSection title="Basics" description="Identify the component and where it lives.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Name"
            placeholder="Primary Button"
            error={errors.name?.message}
            {...register("name", { required: "Name is required" })}
          />
          <Input
            label="Slug"
            placeholder="primary-button"
            error={errors.slug?.message}
            {...register("slug", {
              required: "Slug is required",
              pattern: {
                value: /^[a-z0-9-]+$/,
                message: "Use lowercase letters, numbers and dashes",
              },
            })}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Controller
            control={control}
            name="category"
            rules={{ required: "Pick a category" }}
            render={({ field, fieldState }) => (
              <Field label="Category" required error={fieldState.error?.message}>
                <Select
                  value={field.value}
                  onChange={field.onChange}
                  options={CATEGORY_OPTIONS}
                  placeholder="Select a category"
                  searchable
                  hasError={!!fieldState.error}
                />
              </Field>
            )}
          />
          <Input
            label="Version"
            placeholder="0.1.0"
            hint="Semantic version, e.g. 1.2.0"
            error={errors.version?.message}
            {...register("version", {
              required: "Version is required",
              pattern: { value: SEMVER_PATTERN, message: "Use semver, e.g. 1.2.0" },
            })}
          />
        </div>
      </FormSection>

      <FormSection
        title="Classification"
        description="Lifecycle, audience and supported frameworks."
      >
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Field label="Status">
              <RadioGroup
                name="status"
                value={field.value}
                onChange={field.onChange}
                options={STATUS_OPTIONS}
              />
            </Field>
          )}
        />
        <Controller
          control={control}
          name="visibility"
          render={({ field }) => (
            <Field label="Visibility">
              <RadioGroup
                name="visibility"
                value={field.value}
                onChange={field.onChange}
                options={VISIBILITY_OPTIONS}
              />
            </Field>
          )}
        />
        <Controller
          control={control}
          name="frameworks"
          rules={{ validate: (value) => value.length > 0 || "Pick at least one framework" }}
          render={({ field, fieldState }) => (
            <Field
              label="Frameworks"
              required
              error={fieldState.error?.message}
              hint="Select every framework this component ships for."
            >
              <MultiSelect
                value={field.value}
                onChange={field.onChange}
                options={FRAMEWORK_OPTIONS}
                hasError={!!fieldState.error}
              />
            </Field>
          )}
        />
        <Controller
          control={control}
          name="tags"
          render={({ field }) => (
            <Field label="Tags" hint="Add with Enter, comma, space, or by pasting a list.">
              <ChipsInput
                value={field.value}
                onChange={field.onChange}
                max={10}
                triggers={["enter", "comma", "space", "blur", "paste"]}
              />
            </Field>
          )}
        />
      </FormSection>

      <FormSection title="Details" description="Describe the component and its rollout targets.">
        <Field label="Description">
          <Textarea
            placeholder="What does this component do, and when should it be used?"
            rows={4}
            {...register("description")}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-3">
          <Input
            type="number"
            label="Maintainers"
            min={1}
            error={errors.maintainers?.message}
            {...register("maintainers", {
              valueAsNumber: true,
              min: { value: 1, message: "At least 1" },
            })}
          />
          <Input
            type="number"
            label="Adoption target (%)"
            min={0}
            max={100}
            error={errors.adoptionTarget?.message}
            {...register("adoptionTarget", {
              valueAsNumber: true,
              min: { value: 0, message: "Min 0" },
              max: { value: 100, message: "Max 100" },
            })}
          />
          <Input type="date" label="Release date" {...register("releaseDate")} />
        </div>
        <Field label="Accent color" className="max-w-xs">
          <Input type="color" className="h-12 cursor-pointer p-1" {...register("accentColor")} />
        </Field>
      </FormSection>

      <FormSection title="Assets" description="Upload preview thumbnails or design files.">
        <Controller
          control={control}
          name="thumbnails"
          render={({ field }) => (
            <Field label="Thumbnails">
              <FileInput
                value={field.value}
                onChange={field.onChange}
                accept="image/*"
                multiple
                hint="PNG, JPG or SVG up to 5MB each"
              />
            </Field>
          )}
        />
      </FormSection>

      <FormSection title="Publishing" description="Control release state before saving.">
        <Controller
          control={control}
          name="isPublished"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onChange={field.onChange}
              label="Publish immediately"
              description="Make the component visible in the catalog as soon as it's created."
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
            />
          )}
        />
        <Controller
          control={control}
          name="acceptGuidelines"
          rules={{ validate: (value) => value === true || "You must accept the guidelines" }}
          render={({ field, fieldState }) => (
            <Field error={fieldState.error?.message}>
              <Checkbox
                checked={field.value}
                onChange={field.onChange}
                label="I confirm this component follows the design system guidelines"
                description="Accessibility, theming and naming conventions have been reviewed."
              />
            </Field>
          )}
        />
      </FormSection>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={goBack}>
          Cancel
        </Button>
        <Button type="button" variant="secondary" onClick={handleReset}>
          Reset
        </Button>
        <Button type="submit" loading={isSubmitting}>
          Create component
        </Button>
      </div>
    </form>
  );
}
