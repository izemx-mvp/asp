import { ChevronDown, CircleAlert } from "lucide-react";
import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { ctaClass } from "@/components/site/Cta";
import { WhatsAppIcon } from "@/components/site/icons";
import { waLink } from "@/config/site";
import { useCopy } from "@/i18n";
import { cn } from "@/lib/utils";

export const inputClass =
  "block min-h-13 w-full rounded-xl border border-brand-navy/25 bg-white px-4 py-3 text-base text-brand-navy transition-colors placeholder:text-muted-foreground hover:border-brand-navy/50 focus-visible:border-brand-blue focus-visible:outline-2 focus-visible:outline-offset-0 aria-invalid:border-destructive";

export function ErrorText({ id, children }: { id: string; children?: string | undefined }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-destructive">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}

/** Star for required fields, "optional" for the rest. */
export function Requirement({ required }: { required: boolean }) {
  const { copy } = useCopy();
  return required ? (
    <span aria-hidden="true" className="text-destructive">
      {" *"}
    </span>
  ) : (
    <span className="font-normal text-muted-foreground"> ({copy.ui.form.optional})</span>
  );
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  className?: string;
}

const control = ({ id, error, required = false }: FieldProps) => ({
  id,
  name: id,
  "aria-required": required,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

function FieldShell({ field, children }: { field: FieldProps; children: ReactNode }) {
  return (
    <div className={field.className}>
      <label htmlFor={field.id} className="mb-2 block font-bold">
        {field.label}
        <Requirement required={field.required ?? false} />
      </label>
      {children}
      <ErrorText id={`${field.id}-error`}>{field.error}</ErrorText>
    </div>
  );
}

export function TextField({
  field,
  ...props
}: { field: FieldProps } & Omit<ComponentProps<"input">, "id">) {
  return (
    <FieldShell field={field}>
      <input
        {...control(field)}
        className={cn(inputClass, props.dir === "ltr" && "rtl:text-right")}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  field,
  ...props
}: { field: FieldProps } & Omit<ComponentProps<"textarea">, "id">) {
  return (
    <FieldShell field={field}>
      <textarea {...control(field)} rows={4} className={inputClass} {...props} />
    </FieldShell>
  );
}

export function SelectField({
  field,
  options,
  placeholder,
  ...props
}: { field: FieldProps; options: string[]; placeholder: string } & Omit<
  ComponentProps<"select">,
  "id"
>) {
  return (
    <FieldShell field={field}>
      <div className="relative">
        <select
          {...control(field)}
          className={cn(inputClass, "cursor-pointer appearance-none pe-11")}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2"
        />
      </div>
    </FieldShell>
  );
}

export function FormAlert({ show }: { show: boolean }) {
  const { copy } = useCopy();
  return (
    <div role="alert" className="empty:absolute">
      {show && (
        <p className="rounded-xl bg-destructive/8 px-4 py-3 font-semibold text-destructive">
          {copy.ui.form.fixErrors}
        </p>
      )}
    </div>
  );
}

/** Moves focus to the first invalid control after a failed submit. */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

/** Opens WhatsApp from the submit click. The success panel links to it if the browser blocks this. */
export const openWhatsApp = (message: string) => {
  window.open(waLink(message), "_blank", "noopener,noreferrer");
};

export function FormSuccess({ message, onRestart }: { message: string; onRestart: () => void }) {
  const { copy } = useCopy();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="flex flex-col items-center py-8 text-center">
      <ServiceDial className="w-48" />
      <h3 ref={heading} tabIndex={-1} className="display display-md mt-8 outline-none">
        {copy.ui.form.successTitle}
      </h3>
      <p className="mt-3 max-w-md text-muted-foreground">{copy.ui.form.successBody}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaClass("whatsapp")}
        >
          <WhatsAppIcon className="size-5" />
          {copy.ui.form.reopen}
        </a>
        <button type="button" onClick={onRestart} className={ctaClass("secondary")}>
          {copy.ui.form.restart}
        </button>
      </div>
    </div>
  );
}
