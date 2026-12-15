import { services } from "../data/services";
import type { ServiceId } from "../i18n/types";

/** Reads ?service= on the contact page and drops anything that isn't a known service. */
export function contactSearch(search: Record<string, unknown>): { service?: ServiceId } {
  const match = services.find(({ id }) => id === search["service"]);
  return match ? { service: match.id } : {};
}
