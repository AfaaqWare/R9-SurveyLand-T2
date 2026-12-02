import Image from "next/image";

export default function NavLogo() {
  return (
    <div className="icon-holder flex justify-center items-center">
      <Image
        src="/navicon.svg"
        alt="عقار رود"
        width={183}
        height={48}
        priority
        className="w-[130px] md:w-[183px] h-auto"
      />
    </div>
  );
}