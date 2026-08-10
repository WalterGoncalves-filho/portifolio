import { useTranslations } from "next-intl";
import SectionTag from "./SectionTag";

export default function Contact() {
  const t = useTranslations("contact");
  const tFooter = useTranslations("footer");

  return (
    <>
      <section
        id="contact"
        className="mx-auto max-w-5xl px-6 py-24 sm:px-12 sm:py-25"
      >
        <SectionTag>{t("tag")}</SectionTag>
        <h2 className="font-heading mb-8 text-[34px] font-bold text-[#eef1f5]">
          {t("title")}
        </h2>
        <div className="rounded-md border border-border bg-bg-elev p-14 text-center sm:p-16">
          <p className="mb-5.5 text-base text-[#b8bfc9]">{t("desc")}</p>
          <div className="flex flex-wrap justify-center gap-7 text-sm">
            <a href="mailto:walter@example.com">{t("email")}</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              {t("github")}
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("linkedin")}
            </a>
          </div>
        </div>
      </section>
      <footer className="border-t border-border px-12 py-6.5 text-center text-[12.5px] text-text-dimmer">
        {tFooter("text", { year: new Date().getFullYear() })}
      </footer>
    </>
  );
}
