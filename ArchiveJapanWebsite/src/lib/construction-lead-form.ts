/** Google Form — Construction Lead (SSW Job Opportunity) */
export const CONSTRUCTION_LEAD_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSfW9rGjAz_y6nkldHe4udhXwcpYOS2Q3vMHxl3WoTnd_14Xtw/formResponse";

export const CONSTRUCTION_LEAD_FORM_FIELDS = {
  name: "entry.1876505098",
  phone: "entry.2010515004",
  jlptPass: "entry.1468501206",
  constructionSkill: "entry.508501454",
} as const;

export const JLPT_PASS_OPTIONS = ["হ্যাঁ", "না"] as const;

export const CONSTRUCTION_SKILL_OPTIONS = [
  "Building Construction",
  "Civil Construction",
  "Lifeline & Equipment",
  "None",
] as const;

export type ConstructionLeadFormValues = {
  name: string;
  phone: string;
  jlptPass: string;
  constructionSkill: string;
};

export const EMPTY_CONSTRUCTION_LEAD_FORM: ConstructionLeadFormValues = {
  name: "",
  phone: "",
  jlptPass: "",
  constructionSkill: "",
};

export function buildConstructionLeadFormPayload(
  values: ConstructionLeadFormValues
): Record<string, string> {
  const fbzx = String(Math.floor(Math.random() * 9e18) + 1e17);

  return {
    [CONSTRUCTION_LEAD_FORM_FIELDS.name]: values.name.trim(),
    [CONSTRUCTION_LEAD_FORM_FIELDS.phone]: values.phone.trim(),
    [CONSTRUCTION_LEAD_FORM_FIELDS.jlptPass]: values.jlptPass,
    [`${CONSTRUCTION_LEAD_FORM_FIELDS.jlptPass}_sentinel`]: "",
    [CONSTRUCTION_LEAD_FORM_FIELDS.constructionSkill]: values.constructionSkill,
    [`${CONSTRUCTION_LEAD_FORM_FIELDS.constructionSkill}_sentinel`]: "",
    fvv: "1",
    fbzx,
    partialResponse: `[null,null,"${fbzx}"]`,
    pageHistory: "0",
    submissionTimestamp: "-1",
  };
}

/** Native form POST via hidden iframe — Google Forms blocks readable fetch CORS. */
export function submitConstructionLeadForm(
  values: ConstructionLeadFormValues
): Promise<void> {
  const payload = buildConstructionLeadFormPayload(values);

  return new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("Form can only be submitted in the browser"));
      return;
    }

    const iframeName = "construction-lead-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "Construction lead form submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = CONSTRUCTION_LEAD_FORM_ACTION;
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
