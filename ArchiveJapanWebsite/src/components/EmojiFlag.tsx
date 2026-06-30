import type { FlagCode } from "@/components/FlagIcon";

type EmojiFlagProps = {
  code: FlagCode;
  className?: string;
  title?: string;
};

/** Local PNGs (Apple-style emoji art) — same look on every OS/browser. */
const emojiFlagSrc: Partial<Record<FlagCode, string>> = {
  jp: "/emoji/jp-flag.png",
};

export default function EmojiFlag({ code, className = "", title }: EmojiFlagProps) {
  const src = emojiFlagSrc[code];
  if (!src) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      draggable={false}
      className={`inline-block shrink-0 select-none ${className}`}
    />
  );
}
