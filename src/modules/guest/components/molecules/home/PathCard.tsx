import React from "react";
import Image, { StaticImageData } from "next/image";
export interface PathItem {
  id: number;
  title: string;
  description: string;
  icon: StaticImageData;
}
interface PathCard {
  cardData: PathItem;
}

export default function PathCard({cardData}: PathCard) {
 
    const {icon,title,description} = cardData
ٍ
  return (
    <>
      <div className="ds-bg-secondary p-6 border ds-border rounded-2xl w-full md:w-[47%] lg:w-[30%] ">
        <Image src={icon} className="" alt="" />
        <h4 className="font-bold text-2xl ds-text-panel my-1.5">{title}</h4>
        <p className="text-[16px] ds-text-panel">{description}</p>
      </div>
    </>
  );
}
