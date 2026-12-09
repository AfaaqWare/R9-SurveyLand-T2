import { cn } from "@/lib/utils";
import Images from "@/shared/components/atoms/Images";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { StaticImageData } from "next/image";
import React from "react";


interface props {
  src: string | StaticImageData;
  alt: string;
  title ?:React.ReactNode;
  text ?:React.ReactNode;
  className ?:string
}

export default function OurTeamBox({src,alt,title,text,className}:props) {
  return (
    <div className={cn("flex flex-col ds-rounded-xl w-full  overflow-hidden  ",className)}>
        <Images src={src} alt={alt} className="w-full h-auto "  />
        <div className="ds-bg py-5 md:py-6 lg:py-8">
            <Title variant="secondary" className="ds-font-bold" size="sm">{title}</Title>
            <Text className="font-semibold mt-1">{text}</Text>
        </div>
    </div>
  )
}
