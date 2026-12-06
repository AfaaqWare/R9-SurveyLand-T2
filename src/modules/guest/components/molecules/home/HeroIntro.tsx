import { getTranslations } from 'next-intl/server';

export default async function HeroIntro() {
  const t = await getTranslations('guest.home.hero');

  return (
    <div className="flex w-[90%] max-w-[708px] flex-col items-center gap-2 rounded-md border border-white/15 bg-blue-dark/65 px-4 py-5 text-center md:w-[49%] md:px-[1.9vw] md:py-[1.4vw]">
      <p className="rounded-[14px] bg-badge/35 px-4 py-0.5 text-sm font-semibold text-blue-light md:text-fluid">
        {t('badge')}
      </p>
      <p className="text-sm font-bold text-primary md:text-fluid">
        {t('description')}</p>
    </div>
  );
}