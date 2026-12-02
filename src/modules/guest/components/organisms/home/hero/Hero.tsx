import Image from 'next/image';
import HeroIntro from '../../../molecules/home/hero/HeroIntro';
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate flex h-[440px] flex-col items-center gap-6 bg-hero-bg pt-10 md:h-[41vw] md:max-h-[591px] md:pt-[4.6vw]">
      <Image src="/assets/images/hero-background.jpg" alt="فيلا عصرية بواجهات زجاجية وحديقة مضاءة عند الغروب" fill priority className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/15" />
      <HeroIntro />
      <h1 id="hero-heading" className="px-4 text-center text-[36px] leading-[1.24] font-bold tracking-tight text-blue-light [text-shadow:0_4px_4px_rgb(0_0_0/0.25)] md:text-fluid-xl">
        اكتشف منزلك القادم في قلب
        <br />
        الجمهورية
      </h1>
    </section>
  );
}