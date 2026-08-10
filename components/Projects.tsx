import { useTranslations } from "next-intl";
import SectionTag from "./SectionTag";

const PROJECTS = [
  {
    key: "item1",
    tags: ["Python", "FastAPI", "OCR", "PostgreSQL"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    key: "item2",
    tags: ["FastAPI", "PostgreSQL", "Railway", "Vercel"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    key: "item3",
    tags: ["NestJS", "TypeScript", "React"],
    demoUrl: "#",
    codeUrl: "#",
  },
] as const;

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl px-6 py-24 sm:px-12 sm:py-30"
    >
      <SectionTag>{t("tag")}</SectionTag>
      <h2 className="font-heading mb-9 text-[34px] font-bold text-[#eef1f5]">
        {t("title")}
      </h2>
      <div className="flex flex-col gap-4.5">
        {PROJECTS.map((project) => (
          <div
            key={project.key}
            className="rounded-md border border-border bg-bg-elev p-7 transition-colors hover:border-blue"
          >
            <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
              <h3 className="font-heading text-xl font-bold text-[#eef1f5]">
                {t(`${project.key}.title`)}
              </h3>
              <div className="flex gap-4 pt-0.5 text-[13px] whitespace-nowrap">
                <a
                  href={project.demoUrl}
                  className="text-text-dim transition-colors hover:text-blue"
                >
                  {t("demo")}
                </a>
                <a
                  href={project.codeUrl}
                  className="text-text-dim transition-colors hover:text-blue"
                >
                  {t("code")}
                </a>
              </div>
            </div>
            <p className="mb-4.5 max-w-3xl text-[14.5px] leading-relaxed text-text-dim">
              {t(`${project.key}.desc`)}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[3px] border border-[#23324a] bg-[#101826] px-2.5 py-1 text-xs text-blue"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
