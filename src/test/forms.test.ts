import { describe, expect, it } from "vitest";

import { contactSearch } from "@/lib/contact-search";
import { buildMessage, isEmail, isMoroccanPhone } from "@/lib/forms";

describe("form helpers", () => {
  it.each([
    "0661575681",
    "06 61 57 56 81",
    "+212 661-575-681",
    "00212661575681",
    "+212 (0)5 35 00 00 00",
    "٠٦٦١٥٧٥٦٨١",
  ])("accepts %s", (phone) => expect(isMoroccanPhone(phone)).toBe(true));

  it.each(["", "066157568", "06615756811", "0161575681", "+33661575681", "bonjour"])(
    "rejects %j",
    (phone) => expect(isMoroccanPhone(phone)).toBe(false),
  );

  it("checks e-mail shape", () => {
    expect(isEmail("sav@marque.ma")).toBe(true);
    expect(isEmail("sav@marque")).toBe(false);
  });

  it("builds one line per filled field", () => {
    expect(
      buildMessage("Bonjour", [
        ["Ville", " Fès "],
        ["Marque", ""],
        ["Quoi ?", "Fuite"],
      ]),
    ).toBe("Bonjour\n\nVille : Fès\nQuoi : Fuite");
  });

  it("only accepts known services from the URL", () => {
    expect(contactSearch({ service: "climatisation" })).toEqual({ service: "climatisation" });
    expect(contactSearch({ service: "piscine" })).toEqual({});
  });
});
