import StatItem from "@/modules/guest/components/molecules/home/StatItem";
import { HOME_STATS } from '@/modules/guest/utils/data';
import { getTranslations } from 'next-intl/server';

export default async function StatsSection() {
  const t = await getTranslations('guest.home.stats');

  return (
    <section aria-label={t('label')} className="mx-auto flex max-w-[700px] justify-center py-12 md:py-[4.7vw]">
      {HOME_STATS.map((s) => <StatItem key={s.key} value={s.value} label={t(s.key)} />)}
    </section>
  );
}