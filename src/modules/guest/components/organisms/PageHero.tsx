import Image from "next/image";

type Props = {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  badge?: string;
  note?: string;
};

export default function PageHero({
  image,
  imageAlt,
  title,
  description,
  badge,
  note,
}: Props) {
  return (
    <main className="page-hero">
      <div className="hero-img-container w-full h-[400px] relative py-5">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
        />

        <div className="hero-content absolute inset-0 flex justify-center items-center flex-col gap-5 px-4">
          {badge && (
            <div className="ds-bg-hero-badge px-4 py-2 rounded-xl border ds-border-gold-active">
              <p className="ds-text-gold-active text-medium">{badge}</p>
            </div>
          )}

          <h1 className="text-white font-bold text-xl text-center">{title}</h1>

          <p className="text-white text-center text-medium font-medium max-w-100 leading-7">
            {description}
          </p>

          {note && <span className="ds-text-primary-brand text-medium mt-3">{note}</span>}
        </div>
      </div>
    </main>
  );
}