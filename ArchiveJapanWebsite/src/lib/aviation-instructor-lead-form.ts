/** Google Form — April 2027 Japan Language Program Lead (SSW Aviation Instructor apply) */
export const AVIATION_INSTRUCTOR_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSf9H9x1WCjqjXMN-kIYScL9hM6FkdSPxrd2gEWNq-ody9rzUA/formResponse";

export const AVIATION_INSTRUCTOR_FORM_VIEW =
  "https://docs.google.com/forms/d/e/1FAIpQLSf9H9x1WCjqjXMN-kIYScL9hM6FkdSPxrd2gEWNq-ody9rzUA/viewform";

export const AVIATION_INSTRUCTOR_FORM_FIELDS = {
  name: "entry.1371573370",
  phone: "entry.94059100",
  languageLevel: "entry.450746391",
  intake: "entry.367698607",
} as const;

export const LANGUAGE_LEVEL_OPTIONS = [
  "JLPT N5 Passed",
  "JFT-Basic Passed",
  "N5 শিখছি",
  "Japanese শিখছি",
] as const;

export const INTAKE_OPTIONS = [
  "April 2027",
  "October 2027",
  "এখনও নিশ্চিত নই।",
] as const;

export type AviationInstructorFormValues = {
  name: string;
  phone: string;
  languageLevel: string;
  intake: string;
};

export const EMPTY_AVIATION_INSTRUCTOR_FORM: AviationInstructorFormValues = {
  name: "",
  phone: "",
  languageLevel: "",
  intake: "",
};

export function buildAviationInstructorFormPayload(
  values: AviationInstructorFormValues
): Record<string, string> {
  return {
    [AVIATION_INSTRUCTOR_FORM_FIELDS.name]: values.name.trim(),
    [AVIATION_INSTRUCTOR_FORM_FIELDS.phone]: values.phone.trim(),
    [AVIATION_INSTRUCTOR_FORM_FIELDS.languageLevel]: values.languageLevel,
    [AVIATION_INSTRUCTOR_FORM_FIELDS.intake]: values.intake,
  };
}

/**
 * POST to Google Forms.
 * Google blocks readable CORS, so we use no-cors (opaque) + iframe fallback.
 */
export async function submitAviationInstructorForm(
  values: AviationInstructorFormValues
): Promise<void> {
  if (typeof document === "undefined") {
    throw new Error("Form can only be submitted in the browser");
  }

  const payload = buildAviationInstructorFormPayload(values);

  // Primary: fetch no-cors (works reliably from localhost / production)
  try {
    const body = new URLSearchParams(payload);
    await fetch(AVIATION_INSTRUCTOR_FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    });
    return;
  } catch {
    // Fallback: hidden iframe form POST
  }

  await new Promise<void>((resolve, reject) => {
    const iframeName = "aviation-instructor-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "Aviation instructor form submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = AVIATION_INSTRUCTOR_FORM_ACTION;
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
