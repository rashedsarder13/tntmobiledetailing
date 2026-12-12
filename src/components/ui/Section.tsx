import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", id, className = "" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`} data-reveal>
      <p className={`eyebrow ${tone === "light" ? "text-brand-600" : ""}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`display mt-4 text-[2.6rem] sm:text-6xl lg:text-[4.25rem] ${tone === "light" ? "text-ink-950" : "text-chalk"}`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-lg leading-relaxed ${centered ? "mx-auto" : ""} max-w-2xl ${tone === "light" ? "text-ink-700" : "text-steel-300"}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
