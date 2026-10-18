/** Google Form — Scholarship Japanese Language & Caregiving Skills
 * https://forms.gle/wVYMvDN98hz5eef1A
 */
export const FREE_JP_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSc2zpdWJvggEPAcrO0HDib8fflXZkuLFoIGOIx6Vvt9cyh7ag/formResponse";

export const FREE_JP_FORM_VIEW =
  "https://docs.google.com/forms/d/e/1FAIpQLSc2zpdWJvggEPAcrO0HDib8fflXZkuLFoIGOIx6Vvt9cyh7ag/viewform";

export const FREE_JP_FORM_FIELDS = {
  name: "entry.1384268302",
  phone: "entry.2045974397",
  age: "entry.1342573283",
  education: "entry.549788864",
  address: "entry.1793478848",
} as const;

export const FREE_JP_EDUCATION_OPTIONS = ["JSC", "SSC", "HSC"] as const;

export type FreeJapaneseCourseFormValues = {
  name: string;
  phone: string;
  age: string;
  education: string;
  address: string;
};

export const EMPTY_FREE_JP_FORM: FreeJapaneseCourseFormValues = {
  name: "",
  phone: "",
  age: "",
  education: "",
  address: "",
};

export function buildFreeJapaneseCourseFormPayload(
  values: FreeJapaneseCourseFormValues
): Record<string, string> {
  return {
    [FREE_JP_FORM_FIELDS.name]: values.name.trim(),
    [FREE_JP_FORM_FIELDS.phone]: values.phone.trim(),
    [FREE_JP_FORM_FIELDS.age]: values.age.trim(),
    [FREE_JP_FORM_FIELDS.education]: values.education,
    [FREE_JP_FORM_FIELDS.address]: values.address.trim(),
  };
}

export async function submitFreeJapaneseCourseForm(
  values: FreeJapaneseCourseFormValues
): Promise<void> {
  if (typeof document === "undefined") {
    throw new Error("Form can only be submitted in the browser");
  }

  const payload = buildFreeJapaneseCourseFormPayload(values);

  try {
    await fetch(FREE_JP_FORM_ACTION, {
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
    const iframeName = "free-jp-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "Free Japanese course form submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = FREE_JP_FORM_ACTION;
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
