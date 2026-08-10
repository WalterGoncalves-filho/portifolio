import { useTranslations } from "next-intl";
import SectionTag from "./SectionTag";

const SKILL_GROUPS = [
  { key: "backend", items: ["Python / Django", "Node.js", "NestJS", "PostgreSQL"] },
  { key: "frontend", items: ["JavaScript / TypeScript", "React", "HTML / CSS"] },
  { key: "tools", items: ["Git / GitHub", "Docker", "Vercel / Railway", "Linux (Ubuntu/Debian)"] },
] as const;

export default function Skills() {
  const t = useTranslations("skills");

  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl px-6 py-24 sm:px-12 sm:py-30"
    >
      <SectionTag>{t("tag")}</SectionTag>
      <h2 className="font-heading mb-9 text-[34px] font-bold text-[#eef1f5]">
        {t("title")}
      </h2>
      <div className="grid gap-5 sm:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.key}
            className="rounded-md border border-border bg-bg-elev p-6 transition-colors hover:border-text-dimmer"
          >
            <h3 className="mb-4 text-[11px] font-bold tracking-widest text-green">
              {t(group.key)}
            </h3>
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 py-0.5 text-sm text-[#b8bfc9]"
                >
                  <span className="text-text-dimmer">&gt;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
