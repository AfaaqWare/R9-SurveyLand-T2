import React from 'react'
import Image from 'next/image'
import { StaticImport } from 'next/dist/shared/lib/get-img-props';

interface PathCard {
  id: number;
  title: string;
  description: string;
  icon: StaticImport;
}


export default function PathCard({title,description,icon}:PathCard) {
  return (
   <>
     <div className='ds-bg-secondary p-6 border ds-border rounded-2xl w-1/4 '>
        <Image src={icon}  alt="" />
      <h4 className='font-bold text-2xl ds-text-panel my-1.5'>{title}</h4>
      <p className='text-[16px] ds-text-panel'>{description}</p>
</div>
   </>
  )
}
