import Image from 'next/image';
import { HeroBackground } from '@/assets/images/images';
import HeroIntro from '../../molecules/home/HeroIntro';
import { getTranslations } from 'next-intl/server';

export default async function Hero() {
  const t = await getTranslations('guest.home.hero');

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[480px] flex-col items-center gap-6 bg-blue-dark pt-10 pb-24 md:aspect-[2.6/1] md:min-h-0 md:pt-[4.6vw] md:pb-0"
    >
      <Image
        src={HeroBackground}
        alt={t('imageAlt')}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[65%_center] md:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-black/15" />
      <HeroIntro />
      <h1 id="hero-heading" className="px-4 text-center text-[36px] leading-[1.24] font-bold tracking-tight text-blue-light [text-shadow:0_4px_4px_rgb(0_0_0/0.25)] md:text-fluid-xl">
        {t('titleLine1')} <br /> {t('titleLine2')}
      </h1>
    </section>
  );
}