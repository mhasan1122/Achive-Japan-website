/** Google Form — Seminar Registration (Aug 2026) */
export const ORIENTATION_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSea_ci_oar1h-n7bKrdmr-IFgGRTVLHsspXeksBu-EOWPju0w/formResponse";

export const ORIENTATION_FORM_FIELDS = {
  name: "entry.247637295",
  dateOfBirth: "entry.750568343",
  phone: "entry.1638285739",
  address: "entry.224045238",
  education: "entry.341517250",
  sponsor: "entry.50770376",
  email: "entry.1301923968",
  languageLevel: "entry.1140404849",
  reApply: "entry.433947199",
  whyJapan: "entry.904843906",
} as const;

export const EDUCATION_OPTIONS = [
  "SSC",
  "HSC",
  "Graduation (Running student)",
] as const;

export const SPONSOR_OPTIONS = ["Father", "Mother", "Other"] as const;

export const LANGUAGE_LEVEL_OPTIONS = ["N5", "N4"] as const;

export const REAPPLY_OPTIONS = ["Yes", "No"] as const;

export type OrientationFormValues = {
  name: string;
  dateOfBirth: string;
  phone: string;
  address: string;
  education: string;
  sponsor: string;
  email: string;
  languageLevel: string;
  reApply: string;
  whyJapan: string;
};

export const EMPTY_ORIENTATION_FORM: OrientationFormValues = {
  name: "",
  dateOfBirth: "",
  phone: "",
  address: "",
  education: "",
  sponsor: "",
  email: "",
  languageLevel: "",
  reApply: "",
  whyJapan: "",
};

export const ORIENTATION_WHATSAPP_NUMBERS = [
  { display: "01581-401878", tel: "+8801581401878" },
  { display: "01901-850570", tel: "+8801901850570" },
] as const;

/** Free registration closes when the seminar starts (Dhaka, UTC+6). */
export const ORIENTATION_REGISTRATION_CLOSES_AT = "2026-08-28T11:00:00+06:00";

/** Google date questions need year / month / day as separate POST keys.
 *  This form is two pages: page 0 is the intro, questions are on page 1.
 *  Posting with pageHistory=0 records a timestamp and drops every answer.
 */
export function buildOrientationFormPayload(
  values: OrientationFormValues
): Record<string, string> {
  const fbzx = String(Math.floor(Math.random() * 9e18) + 1e17);

  const payload: Record<string, string> = {
    [ORIENTATION_FORM_FIELDS.name]: values.name.trim(),
    [ORIENTATION_FORM_FIELDS.phone]: values.phone.trim(),
    [ORIENTATION_FORM_FIELDS.address]: values.address.trim(),
    [ORIENTATION_FORM_FIELDS.education]: values.education,
    [`${ORIENTATION_FORM_FIELDS.education}_sentinel`]: "",
    [ORIENTATION_FORM_FIELDS.email]: values.email.trim(),
    [ORIENTATION_FORM_FIELDS.languageLevel]: values.languageLevel,
    [`${ORIENTATION_FORM_FIELDS.languageLevel}_sentinel`]: "",
    [ORIENTATION_FORM_FIELDS.whyJapan]: values.whyJapan.trim(),
    fvv: "1",
    fbzx,
    partialResponse: `[null,null,"${fbzx}"]`,
    pageHistory: "0,1",
    submissionTimestamp: "-1",
  };

  // Date of Birth is now optional on the website UI.
  // If provided, Google date question must be posted as year/month/day keys.
  if (values.dateOfBirth) {
    const [year = "", month = "", day = ""] = values.dateOfBirth.split("-");
    payload[`${ORIENTATION_FORM_FIELDS.dateOfBirth}_year`] = String(
      Number(year) || year
    );
    payload[`${ORIENTATION_FORM_FIELDS.dateOfBirth}_month`] = String(
      Number(month) || month
    );
    payload[`${ORIENTATION_FORM_FIELDS.dateOfBirth}_day`] = String(
      Number(day) || day
    );
  }

  // Sponsor & Re-Apply are optional on the website UI. If they are empty,
  // do not POST them at all (safer for when Google Form has been updated).
  if (values.sponsor) {
    payload[ORIENTATION_FORM_FIELDS.sponsor] = values.sponsor;
    payload[`${ORIENTATION_FORM_FIELDS.sponsor}_sentinel`] = "";
  }

  if (values.reApply) {
    payload[ORIENTATION_FORM_FIELDS.reApply] = values.reApply;
    payload[`${ORIENTATION_FORM_FIELDS.reApply}_sentinel`] = "";
  }

  return payload;
}

/** Native form POST via hidden iframe — Google Forms blocks readable fetch CORS. */
export function submitOrientationForm(
  values: OrientationFormValues
): Promise<void> {
  const payload = buildOrientationFormPayload(values);

  return new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("Form can only be submitted in the browser"));
      return;
    }

    const iframeName = "orientation-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "Registration submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = ORIENTATION_FORM_ACTION;
    form.method = "POST";
    form.target = iframeName;
    form.acceptCharset = "UTF-8";
    form.style.display = "none";

    for (const [name, value] of Object.entries(payload)) {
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

    iframe.addEventListener("load", finish, { once: true });
    document.body.appendChild(form);
    form.submit();
    window.setTimeout(finish, 2500);
  });
}
