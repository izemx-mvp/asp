import { Check, Mail } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { ctaClass } from "@/components/site/Cta";
import { WhatsAppIcon } from "@/components/site/icons";
import { site } from "@/config/site";
import { useCopy } from "@/i18n";
import { buildMessage, isEmail, isMoroccanPhone } from "@/lib/forms";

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

const textKeys = ["company", "brand", "contact", "email", "phone", "volume", "message"] as const;
type TextKey = (typeof textKeys)[number];
type Errors = Partial<Record<TextKey | "cities", string>>;

const requiredKeys: readonly TextKey[] = ["company", "contact", "phone", "message"];
const empty = Object.fromEntries(textKeys.map((key) => [key, ""])) as Record<TextKey, string>;

export function PartnershipForm() {
  const { copy, locale } = useCopy();
  const { partnershipPage, ui } = copy;
  const { fields } = partnershipPage;
  const uid = useId();
  const [values, setValues] = useState(empty);
  const [cities, setCities] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  const clearError = (key: keyof Errors) =>
    setErrors((current) => {
      const { [key]: _cleared, ...rest } = current;
      return rest;
    });

  const toggleCity = (city: string) => {
    setCities((current) =>
      current.includes(city) ? current.filter((item) => item !== city) : [...current, city],
    );
    clearError("cities");
  };

  const validate = (): Errors => {
    const found: Errors = {};
    for (const key of requiredKeys) if (!values[key].trim()) found[key] = fields["required"] ?? "";
    if (values.phone.trim() && !isMoroccanPhone(values.phone)) found.phone = ui.form.invalidPhone;
    if (values.email.trim() && !isEmail(values.email)) found.email = ui.form.invalidEmail;
    if (cities.length === 0) found.cities = ui.form.chooseCities;
    return found;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return focusFirstError(event.currentTarget);

    const row = (key: TextKey): [string, string] => [fields[key] ?? "", values[key]];
    // City order follows the list on the page, not the order of the clicks.
    const chosen = copy.zones.cities
      .filter((city) => cities.includes(city))
      .join(locale === "ar" ? "، " : ", ");
    const message = buildMessage(ui.form.waPartnership, [
      row("company"),
      row("brand"),
      row("contact"),
      row("email"),
      row("phone"),
      row("volume"),
      [fields["cities"] ?? "", chosen],
      row("message"),
    ]);
    const { submitter } = event.nativeEvent as SubmitEvent;
    if (submitter instanceof HTMLButtonElement && submitter.value === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(partnershipPage.eyebrow)}&body=${encodeURIComponent(message)}`;
      return;
    }
    openWhatsApp(message);
    setSent(message);
  };

  if (sent) return <FormSuccess message={sent} onRestart={() => setSent(null)} />;

  const bind = (key: TextKey) => ({
    field: {
      id: `${uid}-${key}`,
      label: fields[key] ?? "",
      required: requiredKeys.includes(key),
      error: errors[key],
    },
    value: values[key],
    onChange: (event: { target: { value: string } }) => {
      setValues((current) => ({ ...current, [key]: event.target.value }));
      clearError(key);
    },
  });

  return (
    <form noValidate onSubmit={submit} className="space-y-7">
      <FormAlert show={Object.keys(errors).length > 0} />
      <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2">
        <TextField {...bind("company")} autoComplete="organization" />
        <TextField {...bind("brand")} />
        <TextField {...bind("contact")} autoComplete="name" />
        <TextField {...bind("phone")} type="tel" dir="ltr" autoComplete="tel" />
        <TextField {...bind("email")} type="email" dir="ltr" autoComplete="email" />
        <SelectField
          {...bind("volume")}
          placeholder={fields["select"] ?? ""}
          options={(fields["volumeOptions"] ?? "").split("|")}
        />
      </div>
      <fieldset aria-describedby={errors.cities ? `${uid}-cities-error` : undefined}>
        <legend className="mb-2 font-bold">
          {fields["cities"]}
          <Requirement required />
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {copy.zones.cities.map((city) => (
            <label
              key={city}
              className="group flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-brand-navy/25 bg-white px-4 font-bold transition-colors hover:border-brand-blue has-checked:border-brand-navy has-checked:bg-brand-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-blue"
            >
              <input
                type="checkbox"
                className="sr-only"
                aria-invalid={errors.cities ? true : undefined}
                checked={cities.includes(city)}
                onChange={() => toggleCity(city)}
              />
              <Check
                aria-hidden="true"
                className="hidden size-4 text-brand-yellow group-has-checked:block"
                strokeWidth={3}
              />
              {city}
            </label>
          ))}
        </div>
        <ErrorText id={`${uid}-cities-error`}>{errors.cities}</ErrorText>
      </fieldset>
      <TextAreaField {...bind("message")} placeholder={fields["messagePlaceholder"]} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={ctaClass("primary", "flex-1")}>
          <WhatsAppIcon className="size-5" />
          {partnershipPage.submit}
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
