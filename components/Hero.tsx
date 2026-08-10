import { useTranslations } from "next-intl";
import ProfilePhoto from "./ProfilePhoto";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="home"
      className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-12 px-6 py-24 sm:flex-row sm:items-center sm:justify-between sm:px-12 sm:py-32"
    >
      <div className="max-w-xl">
        <div className="mb-4.5 text-sm text-text-dimmer">
          <span className="text-green">$</span> {t("prompt")}
        </div>
        <h1 className="font-heading text-5xl leading-[1.02] font-bold tracking-tight text-[#eef1f5] sm:text-6xl md:text-[68px]">
          {t("name")}
        </h1>
        <div className="mt-5 mb-7 text-xl font-medium text-blue sm:text-2xl">
          <span className="text-text-dimmer">{"> "}</span>
          {t("role")}
        </div>
        <p className="mb-10 max-w-lg text-sm leading-relaxed text-text-dim">
          {t("desc")}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-[3px] border border-green bg-green px-5.5 py-3.5 text-sm font-semibold tracking-wide text-bg transition-colors hover:bg-[#83d9a1]"
          >
            [ {t("cta1")} ]
          </a>
          <a
            href="#contact"
            className="rounded-[3px] border border-border px-5.5 py-3.5 text-sm text-text transition-colors hover:border-text-dimmer"
          >
            [ {t("cta2")} ]
          </a>
        </div>
      </div>
      <ProfilePhoto />
    </section>
  );
}
