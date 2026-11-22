/** Google Form — SSW Agriculture Job Opportunity (Japan)
 * https://docs.google.com/forms/d/e/1FAIpQLScANSjmZc2KPQlgGTwkUZ44JHBZdE7Juv8Nh9PTkPq7psAQsQ/viewform
 */
const FORM_ID = "1FAIpQLScANSjmZc2KPQlgGTwkUZ44JHBZdE7Juv8Nh9PTkPq7psAQsQ";

export const SSW_AGRI_FORM_ACTION = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;
export const SSW_AGRI_FORM_VIEW = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;

type TextField = {
  key: string;
  entry: string;
  label: string;
  kind: "text" | "tel" | "number";
  placeholder?: string;
};

type ChoiceField = {
  key: string;
  entry: string;
  label: string;
  kind: "radio" | "checkbox";
  options: readonly string[];
};

export type SswAgricultureField = TextField | ChoiceField;

export const SSW_AGRI_FORM_FIELDS: readonly SswAgricultureField[] = [
  { key: "name", entry: "entry.627865300", label: "নাম", kind: "text", placeholder: "আপনার পূর্ণ নাম" },
  { key: "age", entry: "entry.1064218877", label: "আপনার বয়স কত?", kind: "number", placeholder: "যেমন: ২৫" },
  { key: "phone", entry: "entry.1911780056", label: "ফোন নংঃ", kind: "tel", placeholder: "01XXXXXXXXX" },
  {
    key: "otherAgency",
    entry: "entry.1687788084",
    label:
      "আপনি কি ইতিমধ্যে অন্য কোনো এজেন্সিতে জাপানে যাওয়ার জন্য ফাইল বা পাসপোর্ট জমা দিয়েছেন অথবা কোনো ধরনের আর্থিক লেনদেন করেছেন?",
    kind: "radio",
    options: [
      "না, কোনো এজেন্সিতে ফাইল/পাসপোর্ট জমা দিইনি এবং আর্থিক লেনদেনও করিনি",
      "হ্যাঁ, অন্য এজেন্সিতে ফাইল বা পাসপোর্ট জমা দিয়েছি",
      "হ্যাঁ, অন্য এজেন্সির সঙ্গে আর্থিক লেনদেন করেছি",
      "হ্যাঁ, ফাইল/পাসপোর্ট জমা দিয়েছি এবং আর্থিক লেনদেনও করেছি",
    ],
  },
  { key: "height", entry: "entry.2125879789", label: "আপনার উচ্চতা কত? (সেমি)", kind: "number", placeholder: "যেমন: 168" },
  { key: "weight", entry: "entry.1071536995", label: "আপনার ওজন কত কেজি?", kind: "number", placeholder: "যেমন: 65" },
  {
    key: "japanese",
    entry: "entry.187581405",
    label: "আপনার জাপানি ভাষার যোগ্যতা কী?",
    kind: "radio",
    options: ["JLPT N4", "JLPT N3 বা তার বেশি", "JFT-Basic A2"],
  },
  {
    key: "experience",
    entry: "entry.671979332",
    label: "আপনার কৃষিকাজের পূর্ব অভিজ্ঞতা কতটুকু?",
    kind: "radio",
    options: ["কোনো অভিজ্ঞতা নেই", "১ বছরের কম", "১–২ বছর", "২ বছরের বেশি"],
  },
  {
    key: "sswPassed",
    entry: "entry.2029791357",
    label: "SSW Skill Test পাশ?",
    kind: "checkbox",
    options: ["Crop Farming", "Livestock", "Building Cleaning"],
  },
  {
    key: "buildingCleaning",
    entry: "entry.244862394",
    label: "Building Cleaning বিভাগে SSW যোগ্যতা আছে কি?",
    kind: "radio",
    options: ["হ্যাঁ, পাস করেছি", "না, তবে মার্চ ২০২৭-এর মধ্যে পাস করতে পারব"],
  },
  {
    key: "license",
    entry: "entry.313196199",
    label: "আপনার কি বৈধ ড্রাইভিং লাইসেন্স আছে?",
    kind: "radio",
    options: ["হ্যাঁ", "না"],
  },
  {
    key: "relocate",
    entry: "entry.1540139580",
    label: "জাপানের যেকোনো অঞ্চলে কর্মস্থল ও বাসস্থান পরিবর্তন করতে পারবেন?",
    kind: "radio",
    options: ["হ্যাঁ, কোনো আপত্তি নেই", "না, নির্দিষ্ট অঞ্চলে কাজ করতে চাই"],
  },
  {
    key: "sharedRoom",
    entry: "entry.1656036088",
    label: "ভিন্ন জাতীয়তার ব্যক্তিদের সঙ্গে একই কক্ষে থাকতে পারবেন?",
    kind: "radio",
    options: ["হ্যাঁ", "না"],
  },
  {
    key: "wakeUp",
    entry: "entry.1543007942",
    label: "প্রতিদিন ভোর ৫টায় ঘুম থেকে উঠতে পারবেন?",
    kind: "radio",
    options: ["হ্যাঁ", "না"],
  },
  {
    key: "winterReturn",
    entry: "entry.244149987",
    label: "শীতকালে কাজ কমে গেলে সাময়িকভাবে বাংলাদেশে ফিরে আসতে হলে আপনার আপত্তি আছে কি?",
    kind: "radio",
    options: ["না, কোনো আপত্তি নেই", "হ্যাঁ, আপত্তি আছে"],
  },
  {
    key: "winterCleaning",
    entry: "entry.1363278712",
    label:
      "শীতকালে Building Cleaning-এর কাজ নিশ্চিত নয় এবং কাজ না থাকলে বাংলাদেশে ফিরে আসতে হতে পারে—এটি মেনে নিচ্ছেন?",
    kind: "radio",
    options: ["হ্যাঁ, সম্পূর্ণ বুঝেছি ও সম্মত", "না, সম্মত নই"],
  },
];

/** Radio/text values are strings; checkbox values are string arrays. */
export type SswAgricultureFormValues = Record<string, string | string[]>;

export function emptySswAgricultureForm(): SswAgricultureFormValues {
  return Object.fromEntries(
    SSW_AGRI_FORM_FIELDS.map((f) => [f.key, f.kind === "checkbox" ? [] : ""])
  );
}

export function isSswAgricultureFormComplete(
  values: SswAgricultureFormValues
): boolean {
  return SSW_AGRI_FORM_FIELDS.every((f) => {
    const v = values[f.key];
    return Array.isArray(v) ? v.length > 0 : (v ?? "").trim() !== "";
  });
}

export async function submitSswAgricultureForm(
  values: SswAgricultureFormValues
): Promise<void> {
  if (typeof document === "undefined") {
    throw new Error("Form can only be submitted in the browser");
  }

  const params = new URLSearchParams();
  for (const f of SSW_AGRI_FORM_FIELDS) {
    const v = values[f.key];
    if (Array.isArray(v)) v.forEach((item) => params.append(f.entry, item));
    else params.append(f.entry, v.trim());
  }

  try {
    await fetch(SSW_AGRI_FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });
    return;
  } catch {
    // Fallback below
  }

  await new Promise<void>((resolve, reject) => {
    const iframeName = "ssw-agri-gform-iframe";
    let iframe = document.getElementById(iframeName) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = iframeName;
      iframe.name = iframeName;
      iframe.setAttribute("title", "SSW Agriculture form submit");
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = SSW_AGRI_FORM_ACTION;
    form.method = "POST";
    form.target = iframeName;
    form.acceptCharset = "UTF-8";
    form.style.display = "none";

    params.forEach((value, name) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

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
