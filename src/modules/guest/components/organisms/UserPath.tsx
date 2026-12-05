import React from 'react'
import PathCard from '../molecules/PathCard'
import { img1, img2, img3 } from '@/assets/images/images'

export default function UserPath() {

   let data = [
        {id:1,title:"اختيار العقار المناسب" ,description:"تصفح وتصفية أفضل الخيارات المتاحة لتعثر على العقار الذي يلبي احتياجاتك بدقة." , icon:img1  },
        {id:2,title:"المعاينة والتواصل  مباشرة" ,description:"جدولة المواعيد لمعاينة العقار على الطبيعة والتواصل المباشر مع المالك لإتمام الاتفاق." , icon:img2  },
        {id:3,title:"مراجعة الأوراق وتوقيع العقود" ,description:"فحص قانوني شامل للمستندات والوثائق الرسمية لضمان سلامة وإتمام عملية الشراء." , icon:img3  },
    ]


  return (
   <>
    <div className='mb-10 mr-7'>
    <div className='mb-3'>
      <h2 className='font-bold text-[32px]'>مسار المستخدم</h2>
      <p className='text-[22px] text-primary'>حلول ذكية لكل احتياجاتك العقارية تحت سقف واحد</p>
    </div>

    <div className='flex flex-wrap gap-8'>
       {data.map((item)=>{
        return <PathCard key={item.id} {...item}/>
       })}
    </div>
   </div>
   </>
  )
}
