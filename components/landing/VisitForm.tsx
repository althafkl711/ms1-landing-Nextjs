import { FormEvent, useState } from "react";
import { useLandingText } from "./language";

const needs = [
  "Truck reefer repair",
  "Trailer reefer servicing",
  "New reefer unit",
  "Refurbished reefer unit",
  "Insulated truck box",
  "Refurbished truck box",
  "Van insulation",
  "Truck cabin AC",
  "Fleet maintenance contract",
  "Spare parts",
  "Something else",
];

function validName(value: string) {
  return value.trim().length > 0;
}
function validPhone(value: string) {
  return value.replace(/\D/g, "").length >= 8;
}

export default function VisitForm() {
  const { t } = useLandingText();
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const sending = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setStatus("idle");
    const form = event.currentTarget;
    const name = form.querySelector<HTMLInputElement>("#f-name")!;
    const phone = form.querySelector<HTMLInputElement>("#f-phone")!;
    const invalidName = !validName(name.value);
    const invalidPhone = !validPhone(phone.value);
    setNameError(invalidName);
    setPhoneError(invalidPhone);
    if (invalidName || invalidPhone) {
      (invalidName ? name : phone).focus();
      return;
    }
    const data = new FormData(form);
    const city = String(data.get("city") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();
    // The existing dashboard has one message column and an optional email field.
    const contact = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      email: "",
      service: String(data.get("need") ?? ""),
      message: [city && `${t("City")}: ${city}`, note].filter(Boolean).join(" — "),
    };

    setStatus("sending");
    try {
      const { submitContact } = await import("@/lib/submitContact");
      await submitContact(contact);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form id="visit" noValidate onSubmit={submit} aria-busy={sending}>
      <h3>{t("Request a visit")}</h3>
      <div className="field">
        <label htmlFor="f-name">{t("Your name")}</label>
        <input
          id="f-name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={nameError}
          aria-describedby={nameError ? "e-name" : undefined}
          onChange={(e) => {
            if (nameError) setNameError(!validName(e.target.value));
          }}
        />
        <p className="err" id="e-name" hidden={!nameError}>
          {t("Enter your name.")}
        </p>
      </div>
      <div className="field">
        <label htmlFor="f-phone">{t("Phone number")}</label>
        <input
          id="f-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          aria-invalid={phoneError}
          aria-describedby={phoneError ? "e-phone" : undefined}
          onChange={(e) => {
            if (phoneError) setPhoneError(!validPhone(e.target.value));
          }}
        />
        <p className="err" id="e-phone" hidden={!phoneError}>
          {t("Enter a phone number with at least 8 digits.")}
        </p>
      </div>
      <div className="field">
        <label htmlFor="f-city">{t("City")}</label>
        <input id="f-city" name="city" autoComplete="address-level2" />
      </div>
      <div className="field">
        <label htmlFor="f-need">{t("What do you need?")}</label>
        <select id="f-need" name="need">
          {needs.map((need) => (
            <option key={need}>{t(need)}</option>
          ))}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="f-note">
          {t("Details")} <span>{t("(optional)")}</span>
        </label>
        <textarea id="f-note" name="note" rows={3} />
      </div>
      <button className="btn dark" type="submit" disabled={sending}>
        {t(sending ? "Sending..." : "Send request")}
      </button>
      <p id="sent" role="status">
        {status === "success" && t("Your visit request has been sent.")}
        {status === "error" && t("We couldn’t send your request. Please try again.")}
      </p>
    </form>
  );
}
