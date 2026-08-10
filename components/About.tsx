import { useTranslations } from "next-intl";
import SectionTag from "./SectionTag";

export default function About() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-6 py-24 sm:px-12 sm:py-30"
    >
      <SectionTag>{t("tag")}</SectionTag>
      <h2 className="font-heading mb-6.5 text-[34px] font-bold text-[#eef1f5]">
        {t("title")}
      </h2>
      <div className="grid gap-16 sm:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5 text-[15.5px] leading-relaxed text-text-dim [&_strong]:font-semibold [&_strong]:text-text">
          <p dangerouslySetInnerHTML={{ __html: t.raw("p1") }} />
          <p dangerouslySetInnerHTML={{ __html: t.raw("p2") }} />
          <p>{t("p3")}</p>
        </div>
        <div className="overflow-hidden rounded-md border border-border bg-bg-elev">
          <div className="flex items-center gap-1.75 border-b border-border bg-[#0f1319] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e06c75]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e0af68]" />
            <span className="h-2.5 w-2.5 rounded-full bg-green" />
            <span className="ml-2 text-xs text-text-dimmer">dev.ts</span>
          </div>
          <div className="p-5 text-[13.5px] leading-8">
            <div>
              <span className="text-purple">const</span>{" "}
              <span className="text-blue">dev</span> = {"{"}
            </div>
            <div className="pl-5.5">
              <span className="text-[#7dcfff]">name</span>:{" "}
              <span className="text-[#e0af68]">{t("codeName")}</span>,
            </div>
            <div className="pl-5.5">
              <span className="text-[#7dcfff]">role</span>:{" "}
              <span className="text-[#e0af68]">{t("codeRole")}</span>,
            </div>
            <div className="pl-5.5">
              <span className="text-[#7dcfff]">background</span>:{" "}
              <span className="text-[#e0af68]">{t("codeBackground")}</span>,
            </div>
            <div className="pl-5.5">
              <span className="text-[#7dcfff]">location</span>:{" "}
              <span className="text-[#e0af68]">{t("codeLocation")}</span>,
            </div>
            <div className="pl-5.5">
              <span className="text-[#7dcfff]">status</span>:{" "}
              <span className="text-[#e0af68]">&apos;open_to_work&apos;</span>{" "}
              <span className="text-text-dimmer">{t("codeStatusComment")}</span>
            </div>
            <div>{"};"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
