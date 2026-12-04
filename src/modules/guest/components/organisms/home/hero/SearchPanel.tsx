'use client';

import { useState, type FormEvent } from 'react';
import { ChevronDown, House, MapPin, Wallet, type LucideIcon } from 'lucide-react';
import Button from '../../../atoms/home/hero/HeroButton';
import { BUY_BUDGETS, PROPERTY_TYPES, RENT_BUDGETS, TABS, type Tab } from '@/modules/guest/utils/heroData';
import { useTranslations } from 'next-intl';

{/* Styles for the search panel */ }
const box = 'relative flex min-h-11 items-center gap-2 rounded-md bg-field px-3 text-field-text md:h-[4.2vw] md:max-h-[60px]';
const control = 'focus-ring absolute inset-0 w-full rounded-md bg-transparent ps-10 pe-3 text-sm placeholder:text-field-text md:text-fluid';

{/* Props for the select dropdown */ }
type Option = { value: string; label: string };
type SelectProps = { icon: LucideIcon; label: string; options: Option[]; value: string; onChange: (v: string) => void };
function Select({ icon: Icon, label, options, value, onChange }: SelectProps) {
  return (
    <div className={box}>
      <Icon size={20} aria-hidden />
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={`${control} cursor-pointer appearance-none`}>
        <option value="">{label}</option>
        {options.map((o) => <option key={o.value} value={o.value}>
          {o.label}
        </option>)}
      </select>
      <ChevronDown size={20} aria-hidden className="ms-auto" />
    </div>
  );
}

export default function SearchPanel() {
  const t = useTranslations('Home.search');
  const [tab, setTab] = useState<Tab>(TABS[0]);
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');
  const [summary, setSummary] = useState('');

  const typeOptions = PROPERTY_TYPES.map((k) => ({ value: k, label: t(`types.${k}`) }));
  const budgetOptions = (tab === 'rent' ? RENT_BUDGETS : BUY_BUDGETS).map((k) => ({ value: k, label: t(`budgets.${k}`) }));

  function changeTab(next: Tab) {
    setTab(next);
    setBudget('');
    setSummary('');
  }

  function search(e: FormEvent) {
    e.preventDefault();
    setSummary(
      [
        t(`tabs.${tab}`),
        city.trim() || t('all.cities'),
        type ? t(`types.${type}`) : t('all.types'),
        budget ? t(`budgets.${budget}`) : t('all.budgets'),
      ].join(' · '),
    );
  }

  return (
    <>
      <form onSubmit={search} aria-label={t('formLabel')} className="rounded-md border border-black/5 bg-card p-4 shadow-[0_2px_2px_rgb(0_0_0/0.15)] md:p-[1.5vw]">
        {/* TABS */}
        <div role="tablist" aria-label={t('tablistLabel')} className="flex border-b border-line pb-3">
          {TABS.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => changeTab(k)}
              className={`focus-ring min-h-8 cursor-pointer rounded-xl px-3 text-sm font-semibold whitespace-nowrap hover:bg-secondary-hover hover:text-blue-light md:px-[1.7vw] md:text-fluid ${tab === k ? 'bg-tab-active text-blue-light' : ''}`}
            >
              {t(`tabs.${k}`)}
            </button>
          ))}
        </div>

        {/* SEARCH FIELDS */}
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-[2.4fr_1fr_1fr_auto] md:gap-[1.2vw]">
          <div className={`${box} col-span-2 md:col-span-1`}>
            <MapPin size={20} aria-hidden />
            <input aria-label={t("cityPlaceholder")} placeholder={t("cityPlaceholder")} value={city} onChange={(e) => setCity(e.target.value)} className={control} />
          </div>
          <Select icon={House} label={t('propertyType')} options={typeOptions} value={type} onChange={setType} />
          <Select icon={Wallet} label={t('budget')} options={budgetOptions} value={budget} onChange={setBudget} />
          <Button type="submit" className="col-span-2 md:col-span-1">{t('submit')}</Button>
        </div>
      </form>

      {/* I added this section; to display the results of the search. */}
      {summary && (
        <section aria-live="polite" className="mt-5 rounded-md border border-gold-normal/50 bg-panel p-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-bold">{t('summaryTitle')}</h2>
            <Button variant="link" onClick={() => setSummary('')}>{t('close')}</Button>
          </div>
          <p className="leading-7">{summary}</p>
          <p className="mt-2 leading-7 text-blue-dark/60">{t('previewNote')}</p>
        </section>
      )}
    </>
  );
}