import type { ServiceId } from "../i18n/types";
import { services } from "./services";

/** CSS class that sets the --tint variables for a service. */
export const toneClass = (id: ServiceId): string =>
  `tone-${services.find((service) => service.id === id)?.tone ?? "blue"}`;
