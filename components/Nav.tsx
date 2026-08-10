"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export default function Nav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();

  function toggleLocale() {
    const next = locale === "pt" ? "en" : "pt";
    router.replace(pathname, { locale: next });
  }

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-bg/85 px-6 py-4.5 backdrop-blur-md sm:px-12">
      <div className="text-sm whitespace-nowrap text-text-dim">
        <span className="text-green">walter</span>
        <span className="text-text-dimmer">@</span>
        <span className="text-blue">{t("brand")}</span>
        <span className="text-text-dimmer">:~$</span>
        <span className="cursor-blink ml-1 inline-block h-3.5 w-2 align-middle bg-text" />
      </div>
      <ul className="flex items-center gap-8">
        <li className="hidden sm:block">
          <a
            href="#about"
            className="text-[13px] tracking-wide text-text-dim transition-colors hover:text-green"
          >
            {t("about")}
          </a>
        </li>
        <li className="hidden sm:block">
          <a
            href="#skills"
            className="text-[13px] tracking-wide text-text-dim transition-colors hover:text-green"
          >
            {t("skills")}
          </a>
        </li>
        <li className="hidden sm:block">
          <a
            href="#projects"
            className="text-[13px] tracking-wide text-text-dim transition-colors hover:text-green"
          >
            {t("projects")}
          </a>
        </li>
        <li className="hidden sm:block">
          <a
            href="#contact"
            className="text-[13px] tracking-wide text-text-dim transition-colors hover:text-green"
          >
            {t("contact")}
          </a>
        </li>
        <li>
          <button
            onClick={toggleLocale}
            className="rounded-[3px] border border-border px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-text transition-colors hover:border-text-dimmer"
            aria-label="Toggle language"
          >
            {locale === "pt" ? "EN" : "PT"}
          </button>
        </li>
      </ul>
    </nav>
  );
}
