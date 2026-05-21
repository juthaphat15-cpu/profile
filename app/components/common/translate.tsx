"use client";

import { useLanguage } from "@/context/LanguageContext";

interface TranslateProps {
  en: string;
  th: string;
  enClassName?: string; // class สำหรับภาษาอังกฤษ
  thClassName?: string; // class สำหรับภาษาไทย
}

export default function Translate({ en, th, enClassName, thClassName }: TranslateProps) {
  const { lang } = useLanguage();

  if (lang === "th") {
    return <span className={thClassName}>{th}</span>;
  }

  return <span className={enClassName}>{en}</span>;
}