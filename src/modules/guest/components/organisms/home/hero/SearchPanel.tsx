'use client';

import { useState, type FormEvent } from 'react';
import { ChevronDown, House, MapPin, Wallet, type LucideIcon } from 'lucide-react';
import Button from '../../../atoms/home/hero/HeroButton';

const TABS = ['شراء', 'استئجار', 'بيع', 'مشاريع جديدة'];
const PROPERTY_TYPES = ['شقة', 'فيلا', 'تاون هاوس', 'مكتب', 'أرض'];
const BUY_BUDGETS = ['أقل من ٢ مليون ج.م', '٢ – ٥ مليون ج.م', '٥ – ١٠ مليون ج.م', 'أكثر من ١٠ مليون ج.م'];
const RENT_BUDGETS = ['أقل من ١٠٬٠٠٠ ج.م شهرياً', '١٠٬٠٠٠ – ٢٥٬٠٠٠ ج.م', 'أكثر من ٢٥٬٠٠٠ ج.م'];

const box = 'relative flex min-h-11 items-center gap-2 rounded-md bg-field px-3 text-field-text md:h-[4.2vw] md:max-h-[60px]';
const control = 'focus-ring absolute inset-0 w-full rounded-md bg-transparent ps-10 pe-3 text-sm placeholder:text-field-text md:text-fluid';

type SelectProps = { icon: LucideIcon; label: string; options: string[]; value: string; onChange: (v: string) => void };

function Select({ icon: Icon, label, options, value, onChange }: SelectProps) {
  return (
    <div className={box}>
      <Icon size={20} aria-hidden />
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={`${control} cursor-pointer appearance-none`}>
        <option value="">{label}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={20} aria-hidden className="ms-auto" />
    </div>
  );
}

export default function SearchPanel() {
  const [tab, setTab] = useState(TABS[0]);
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');
  const [summary, setSummary] = useState('');

  function changeTab(next: string) {
    setTab(next);
    setBudget('');
    setSummary('');
  }

  function search(e: FormEvent) {
    e.preventDefault();
    setSummary([tab, city.trim() || 'جميع المدن', type || 'جميع أنواع العقارات', budget || 'جميع الميزانيات'].join(' · '));
  }

  return (
    <>
      <form onSubmit={search} aria-label="البحث عن عقار" className="rounded-md border border-black/5 bg-card p-4 shadow-[0_2px_2px_rgb(0_0_0/0.15)] md:p-[1.5vw]">
        <div role="tablist" aria-label="نوع البحث" className="flex border-b border-line pb-3">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => changeTab(t)}
              className={`focus-ring min-h-11 cursor-pointer rounded-md px-3 text-sm font-semibold whitespace-nowrap hover:bg-tab-active md:px-[1.7vw] md:text-fluid ${tab === t ? 'bg-tab-active' : ''}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-[2.4fr_1fr_1fr_auto] md:gap-[1.2vw]">
          <div className={`${box} col-span-2 md:col-span-1`}>
            <MapPin size={20} aria-hidden />
            <input aria-label="المدينة، الحي" placeholder="المدينة، الحي" value={city} onChange={(e) => setCity(e.target.value)} className={control} />
          </div>
          <Select icon={House} label="نوع العقار" options={PROPERTY_TYPES} value={type} onChange={setType} />
          <Select icon={Wallet} label="الميزانية" options={tab === 'استئجار' ? RENT_BUDGETS : BUY_BUDGETS} value={budget} onChange={setBudget} />
          <Button type="submit" className="col-span-2 md:col-span-1">بحث</Button>
        </div>
      </form>

      {summary && (
        <section aria-live="polite" className="mt-5 rounded-md border border-gold/50 bg-panel p-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-bold">ملخص البحث</h2>
            <Button variant="link" onClick={() => setSummary('')}>إغلاق</Button>
          </div>
          <p className="leading-7">{summary}</p>
          <p className="mt-2 leading-7 text-ink/60">هذه معاينة تفاعلية للبحث. لا توجد قاعدة بيانات عقارات متصلة.</p>
        </section>
      )}
    </>
  );
}