/** Google Form — SSW Caregiver Female Scholarship Lead
 * https://forms.gle/57ZFBHHVrmnbdwgo8
 */
export const CAREGIVER_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSdXyRzR91msTYkYG1vX_--BCVre8YTRI3GoBCG-FfXL36MCzQ/formResponse";

export const CAREGIVER_FORM_VIEW =
  "https://docs.google.com/forms/d/e/1FAIpQLSdXyRzR91msTYkYG1vX_--BCVre8YTRI3GoBCG-FfXL36MCzQ/viewform";

export const CAREGIVER_FORM_FIELDS = {
  name: "entry.1715447121",
  age: "entry.1355237244",
  phone: "entry.471983954",
  education: "entry.999632239",
  japaneseInterest: "entry.41360001",
  district: "entry.629398614",
} as const;

/** Exact option labels from the Google Form */
export const CAREGIVER_EDUCATION_OPTIONS = ["SSC", "HSC or Higher"] as const;

export const CAREGIVER_JAPANESE_INTEREST_OPTIONS = ["YES", "NO"] as const;

export type CaregiverFormValues = {
  name: string;
  age: string;
  phone: string;
  education: string;
  japaneseInterest: string;
  district: string;
};

export const EMPTY_CAREGIVER_FORM: CaregiverFormValues = {
  name: "",
  age: "",
  phone: "",
  education: "",
  japaneseInterest: "",
  district: "",
};

export function buildCaregiverFormPayload(
  values: CaregiverFormValues
): Record<string, string> {
  return {
    [CAREGIVER_FORM_FIELDS.name]: values.name.trim(),
    [CAREGIVER_FORM_FIELDS.age]: values.age.trim(),
    [CAREGIVER_FORM_FIELDS.phone]: values.phone.trim(),
    [CAREGIVER_FORM_FIELDS.education]: values.education,
    [CAREGIVER_FORM_FIELDS.japaneseInterest]: values.japaneseInterest,
    [CAREGIVER_FORM_FIELDS.district]: values.district.trim(),
  };
}

export async function submitCaregiverForm(
  values: CaregiverFormValues
): Promise<void> {
  if (typeof document === "undefined") {
    throw new Error("Form can only be submitted in the browser");
  }

  const payload = buildCaregiverFormPayload(values);

  try {
    await fetch(CAREGIVER_FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(payload),
    });
    return;
  } catch {
    // Fallback below
  }

  await new Promise<void>((resolve, reject) => {
    const iframeName = "caregiver-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "Caregiver form submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = CAREGIVER_FORM_ACTION;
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
