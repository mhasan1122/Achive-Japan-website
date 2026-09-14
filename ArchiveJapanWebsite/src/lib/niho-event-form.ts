/** Google Form — NIHO Event Registration */
export const NIHO_EVENT_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSc5mwTDjkgA4ijJ41pjrfvD6rPy1SvfZWNWJHZRT3dfEzb0TQ/formResponse";

export const NIHO_EVENT_FORM_VIEW =
  "https://docs.google.com/forms/d/e/1FAIpQLSc5mwTDjkgA4ijJ41pjrfvD6rPy1SvfZWNWJHZRT3dfEzb0TQ/viewform";

export const NIHO_EVENT_FORM_FIELDS = {
  name: "entry.1897735098",
  phone: "entry.1098712312",
  languageLevel: "entry.1912042460",
  interest: "entry.1368253968",
} as const;

/** Exact option labels from the Google Form */
export const NIHO_LANGUAGE_LEVEL_OPTIONS = [
  "N5",
  "N4",
  "N3",
  "N2",
  "JFT-Basic",
  "নেই",
] as const;

export const NIHO_INTEREST_OPTIONS = ["SSW Job", "Japan Study"] as const;

export type NihoEventFormValues = {
  name: string;
  phone: string;
  languageLevel: string;
  interest: string;
};

export const EMPTY_NIHO_EVENT_FORM: NihoEventFormValues = {
  name: "",
  phone: "",
  languageLevel: "",
  interest: "",
};

export function buildNihoEventFormPayload(
  values: NihoEventFormValues
): URLSearchParams {
  const body = new URLSearchParams();
  body.append(NIHO_EVENT_FORM_FIELDS.name, values.name.trim());
  body.append(NIHO_EVENT_FORM_FIELDS.phone, values.phone.trim());
  body.append(NIHO_EVENT_FORM_FIELDS.languageLevel, values.languageLevel);
  body.append(NIHO_EVENT_FORM_FIELDS.interest, values.interest);
  return body;
}

/**
 * POST to Google Forms.
 * Google blocks readable CORS, so we use no-cors (opaque) + iframe fallback.
 */
export async function submitNihoEventForm(
  values: NihoEventFormValues
): Promise<void> {
  if (typeof document === "undefined") {
    throw new Error("Form can only be submitted in the browser");
  }

  const payload = buildNihoEventFormPayload(values);

  try {
    await fetch(NIHO_EVENT_FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: payload,
    });
    return;
  } catch {
    // Fallback below
  }

  await new Promise<void>((resolve, reject) => {
    const iframeName = "niho-event-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "NIHO event form submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = NIHO_EVENT_FORM_ACTION;
    form.method = "POST";
    form.target = iframeName;
    form.acceptCharset = "UTF-8";
    form.style.display = "none";

    for (const [name, value] of payload.entries()) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      form.remove();
      resolve();
    };

    try {
      iframe.addEventListener("load", finish, { once: true });
      document.body.appendChild(form);
      form.submit();
      window.setTimeout(finish, 2000);
    } catch (err) {
      form.remove();
      reject(err);
    }
  });
}
