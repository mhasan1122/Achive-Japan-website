/** Google Form — SSW Aviation Instructor application */
export const AVIATION_INSTRUCTOR_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSe77rffdE5lRUi2rP60yQ-J6BOVAQH5ibfZie3CdkEnXeW_vQ/formResponse";

export const AVIATION_INSTRUCTOR_FORM_VIEW =
  "https://docs.google.com/forms/d/e/1FAIpQLSe77rffdE5lRUi2rP60yQ-J6BOVAQH5ibfZie3CdkEnXeW_vQ/viewform";

export const AVIATION_INSTRUCTOR_FORM_FIELDS = {
  name: "entry.1504099436",
  phone: "entry.1989157511",
  languageQualification: "entry.943578155",
  aviationSkillsPassed: "entry.383102947",
} as const;

/** Exact option labels from the Google Form */
export const LANGUAGE_QUALIFICATION_OPTIONS = [
  "JLPT N2",
  "JLPT N3",
  "LPT N4",
  "JFT-Basic",
] as const;

export const AVIATION_SKILLS_PASSED_OPTIONS = [
  "Yes (হ্যাঁ)",
  "No (না)",
] as const;

export type AviationInstructorFormValues = {
  name: string;
  phone: string;
  languageQualification: string;
  aviationSkillsPassed: string;
};

export const EMPTY_AVIATION_INSTRUCTOR_FORM: AviationInstructorFormValues = {
  name: "",
  phone: "",
  languageQualification: "",
  aviationSkillsPassed: "",
};

export function buildAviationInstructorFormPayload(
  values: AviationInstructorFormValues
): Record<string, string> {
  return {
    [AVIATION_INSTRUCTOR_FORM_FIELDS.name]: values.name.trim(),
    [AVIATION_INSTRUCTOR_FORM_FIELDS.phone]: values.phone.trim(),
    [AVIATION_INSTRUCTOR_FORM_FIELDS.languageQualification]:
      values.languageQualification,
    [AVIATION_INSTRUCTOR_FORM_FIELDS.aviationSkillsPassed]:
      values.aviationSkillsPassed,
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
