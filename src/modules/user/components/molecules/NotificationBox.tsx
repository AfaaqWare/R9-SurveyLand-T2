import Images from "@/shared/components/atoms/Images";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import {Dot} from "@/assets/icons/icons"
import { StaticImageData } from "next/image";
import React from "react";

interface props{
    src: string | StaticImageData;
    alt :string,
    title ?:React.ReactNode,
    text?:React.ReactNode,
    texttime ?:React.ReactNode,
 
}

export default function NotificationBox({src,alt,title,text,texttime}:props) {

  return (
    <div className="ds-bg ds-border-primary ds-radius-md border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 md:p-5">

        <div className="flex gap-3 sm:gap-4 md:gap-5 min-w-0 flex-1 ">
            <div className="w-9 h-9 sm:w-10 sm:h-10 ds-bg-icon ds-radius-md flex items-center justify-center shrink-0">
                <Images
                    src={src}
                    alt={alt}
                    width={20}
                    height={20}
                    className="!w-4 !h-4 sm:!w-5 sm:!h-5 object-contain"
                />
            </div>
            <div className="flex flex-col gap-2  min-w-0">
                <Title size="sm" className="ds-font-bold  break-words">{title}</Title>
                <Text size="sm" color="gray">{text}</Text>
            </div>
        </div>
        <div className="flex gap-2 items-center self-end sm:self-auto shrink-0">
            <Dot size={35} />
            <Text size="sm" color="gray">{texttime}</Text>
        </div>
    </div>
  )
}
