import { useTranslations } from "next-intl";
import { ArrowButton } from "@/components/ArrowButton";
import { Logo } from "@/components/Logo";
import { formatDate, weekday } from "@/lib/calc";
import { TODAY } from "@/lib/mock-data";

export default function LoginPage() {
  const t = useTranslations("login");
  const tc = useTranslations("common");
  return (
    <main className="flex h-dvh flex-col gap-2.5 p-4 lg:grid lg:h-[calc(100dvh-2rem)] lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:p-0">
      <div className="flex items-center justify-between rounded bg-white p-4 lg:col-start-2">
        <div className="flex items-center gap-2.5">
          <Logo size={26} />
          <span className="font-pixel text-xl font-bold">{tc("brand")}</span>
        </div>
        <span className="text-[11px] text-muted">{tc("version")}</span>
      </div>

      <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded bg-white p-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:p-10">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 360 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" className="stroke-aqua" strokeWidth="1.2">
            <path d="M200 140c0-40 30-70 70-66s60 30 52 64-40 56-74 50-48-20-48-48z" />
            <path d="M170 142c-4-60 44-98 100-94s88 46 76 96-58 82-108 74-64-26-68-76z" />
            <path d="M138 140c-6-80 60-128 134-122s116 60 100 126-76 108-142 98-86-36-92-102z" />
            <path d="M106 136c-8-100 76-160 168-152s146 76 126 158-96 136-178 124-108-46-116-130z" />
            <path d="M74 132c-10-120 92-192 202-182s176 92 152 190-116 164-214 150-130-56-140-158z" />
            <path d="M60 400c0-24 20-40 42-38s38 20 34 40-24 32-44 30-32-12-32-32z" />
            <path d="M34 398c0-40 32-66 70-62s62 34 56 66-40 52-72 48-54-20-54-52z" />
            <path d="M8 396c0-56 46-92 98-86s88 48 78 92-56 74-102 68-74-30-74-74z" />
            <path d="M-18 394c0-72 60-118 126-110s114 62 100 118-72 96-132 88-94-40-94-96z" />
          </g>
        </svg>
        <div className="relative flex flex-col gap-0.5 text-xs">
          <span>{t("kicker")}</span>
          <span className="text-muted">{tc("dateLine", { weekday: weekday(TODAY), date: formatDate(TODAY) })}</span>
        </div>
        <div className="relative font-pixel text-[84px] leading-[0.9] font-bold text-aqua-deep" aria-hidden="true">
          <div>{t("posterTop")}</div>
          <div>{t("posterBottom")}</div>
        </div>
        <div className="relative flex flex-col gap-2.5">
          <p className="text-[22px] leading-tight font-bold whitespace-pre-line">{t("headline")}</p>
          <p className="max-w-[300px] text-[13px] leading-normal text-soft">{t("intro")}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded bg-white p-4 lg:col-start-2 lg:mx-auto lg:w-full lg:max-w-[480px] lg:gap-5 lg:self-center lg:p-10">
        <h1 className="hidden text-xl font-bold lg:block">{t("title")}</h1>
        <ArrowButton href="/">{t("google")}</ArrowButton>
        <p className="text-[11px] leading-normal text-muted">{t("allowedOnly")}</p>
      </div>
    </main>
  );
}
