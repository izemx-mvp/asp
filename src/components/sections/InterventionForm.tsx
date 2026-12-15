import { Mail } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";

import { DeviceArt } from "@/components/graphics/DeviceArt";
import { ctaClass } from "@/components/site/Cta";
import { WhatsAppIcon } from "@/components/site/icons";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { useCopy } from "@/i18n";
import type { ServiceId } from "@/i18n/types";
import { buildMessage, isMoroccanPhone } from "@/lib/forms";

import {
  ErrorText,
  focusFirstError,
  FormAlert,
  FormSuccess,
  openWhatsApp,
  Requirement,
  SelectField,
  TextAreaField,
  TextField,
} from "./FormParts";

type Values = {
  kind: "individual" | "pro";
  service: ServiceId | "";
  city: string;
  description: string;
  name: string;
  phone: string;
};
type Errors = Partial<Record<keyof Values, string>>;

/** Prepares a WhatsApp message on the visitor's device. Nothing is sent to or stored by the site. */
export function InterventionForm({ service }: { service?: ServiceId | undefined }) {
  const { copy } = useCopy();
  const { contactPage, ui } = copy;
  const { fields } = contactPage;
  const uid = useId();
  const [values, setValues] = useState<Values>({
    kind: "individual",
    service: service ?? "",
    city: "",
    description: "",
    name: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => {
    if (service) setValues((current) => ({ ...current, service }));
  }, [service]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const { [key]: _cleared, ...rest } = current;
      return rest;
    });
  };

  const validate = (): Errors => {
    const required = fields["required"] ?? "";
    const found: Errors = {};
    if (!values.service) found.service = ui.form.chooseService;
    if (!values.city) found.city = ui.form.chooseCity;
    if (!values.description.trim()) found.description = required;
    if (!values.name.trim()) found.name = required;
    if (!values.phone.trim()) found.phone = required;
    else if (!isMoroccanPhone(values.phone)) found.phone = ui.form.invalidPhone;
    return found;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return focusFirstError(event.currentTarget);

    const message = buildMessage(ui.form.waIntervention, [
      [fields["kind"] ?? "", fields[values.kind] ?? ""],
      [fields["service"] ?? "", values.service ? copy.serviceName(values.service) : ""],
      [fields["city"] ?? "", values.city],
      [fields["description"] ?? "", values.description],
      [fields["name"] ?? "", values.name],
      [fields["phone"] ?? "", values.phone],
    ]);
    const { submitter } = event.nativeEvent as SubmitEvent;
    if (submitter instanceof HTMLButtonElement && submitter.value === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(copy.nav.request)}&body=${encodeURIComponent(message)}`;
      return;
    }
    openWhatsApp(message);
    setSent(message);
  };

  if (sent) return <FormSuccess message={sent} onRestart={() => setSent(null)} />;

  const id = (key: keyof Values) => `${uid}-${key}`;

  return (
    <form noValidate onSubmit={submit} className="space-y-7">
      <FormAlert show={Object.keys(errors).length > 0} />

      <fieldset>
        <legend className="mb-2 font-bold">{fields["kind"]}</legend>
        <div className="grid grid-cols-2 rounded-2xl bg-secondary p-1.5">
          {(["individual", "pro"] as const).map((kind) => (
            <label
              key={kind}
              className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-2 text-center font-bold transition-colors has-checked:bg-brand-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-blue"
            >
              <input
                type="radio"
                name={id("kind")}
                className="sr-only"
                checked={values.kind === kind}
                onChange={() => set("kind", kind)}
              />
              {fields[kind]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset aria-describedby={errors.service ? `${id("service")}-error` : undefined}>
        <legend className="mb-2 font-bold">
          {fields["service"]}
          <Requirement required />
        </legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {services.map((option) => (
            <label
              key={option.id}
              className={`tone-${option.tone} group relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-border bg-white p-3 pt-5 text-center text-sm leading-tight font-bold transition-colors hover:border-(--tint) has-checked:border-(--tint) has-checked:bg-(--tint-soft) has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-blue`}
            >
              <input
                type="radio"
                name={id("service")}
                className="sr-only"
                aria-invalid={errors.service ? true : undefined}
                checked={values.service === option.id}
                onChange={() => set("service", option.id)}
              />
              <DeviceArt id={option.id} className="w-20" />
              <span className="my-auto">{copy.serviceName(option.id)}</span>
            </label>
          ))}
        </div>
        <ErrorText id={`${id("service")}-error`}>{errors.service}</ErrorText>
      </fieldset>

      <TextAreaField
        field={{
          id: id("description"),
          label: fields["description"] ?? "",
          required: true,
          error: errors.description,
        }}
        placeholder={fields["descriptionPlaceholder"]}
        value={values.description}
        onChange={(event) => set("description", event.target.value)}
      />

      <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2">
        <SelectField
          field={{
            id: id("city"),
            label: fields["city"] ?? "",
            required: true,
            error: errors.city,
            className: "sm:col-span-2",
          }}
          placeholder={fields["select"] ?? ""}
          options={[...copy.zones.cities, ui.form.otherCity]}
          value={values.city}
          onChange={(event) => set("city", event.target.value)}
        />
        <TextField
          field={{
            id: id("name"),
            label: fields["name"] ?? "",
            required: true,
            error: errors.name,
          }}
          autoComplete="name"
          value={values.name}
          onChange={(event) => set("name", event.target.value)}
        />
        <TextField
          field={{
            id: id("phone"),
            label: fields["phone"] ?? "",
            required: true,
            error: errors.phone,
          }}
          type="tel"
          dir="ltr"
          autoComplete="tel"
          value={values.phone}
          onChange={(event) => set("phone", event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={ctaClass("primary", "flex-1")}>
          <WhatsAppIcon className="size-5" />
          {contactPage.submit}
        </button>
        {site.email && (
          <button type="submit" value="email" className={ctaClass("secondary")}>
            <Mail aria-hidden="true" className="size-4.5" />
            {ui.form.sendEmail}
          </button>
        )}
      </div>
    </form>
  );
}
