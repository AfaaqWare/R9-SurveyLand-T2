"use client"
import { cn } from "@/lib/utils";
import NotificationInfo from "@/modules/protected/components/molecules/NotificationInfo";
import { NotificationData, NotificationsLinks } from "@/modules/protected/types/NotificationLinks";
import { useState } from "react";
import NotificationBox from "../molecules/NotificationBox";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";


export default function Notification() {

  const t =useTranslations("notifications")

  const[active ,setActive]=useState("notifications")
  const [notification,setNotification]=useState(NotificationData)

  return (
    <div className=" ds-bg-main py-6 sm:py-8 md:py-10">
      <div className="ds-container">
        <NotificationInfo title="محمد  عبدالله العمري"></NotificationInfo>

        <div className="m-auto ds-bg ds-border-primary ds-radius-md border w-[50%] md:w-[60%] lg:w-[25%]  flex justify-between items-center px-1.5 sm:px-2 md:px-3 py-1.5 sm:py-2 my-6 sm:my-8 md:my-10">

            {NotificationsLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={cn(
                  "px-4 md:px-4 lg:px-5 py-1.5 sm:py-2 ds-text-gold-dark ds-font-bold text-[10px] sm:text-xs md:text-sm lg:text-base cursor-pointer flex gap-1 sm:gap-2 items-center justify-center whitespace-nowrap",
                  active === item.id &&
                    "ds-bg-secondary !ds-text-panel ds-radius-md"
                )}
              >
        
              {item.id ==="notifications" &&
                notification.filter((notification) => !notification.isRead).length > 0 && (
                  <div className={cn(
                      "ds-bg-blue-dark size-5 sm:size-6 md:size-7 rounded-full flex items-center justify-center shrink-0",
                      active === item.id && "!ds-bg-primary"
                    )}>
                      <Title
                          variant="white"
                          size="sm"
                          className={cn(active === item.id && "ds-text-blue-dark")}
                      >
                        {notification.filter((notification) => !notification.isRead).length}
                      </Title>
                  </div>
                )
                }
                                        
                {t(item.label)}
              </button>
            ))}
        </div>
        
            {active === "notifications"  && 
                <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
                    {notification.map((data,id)=>(
                        <NotificationBox key={id} src={data.src} alt={data.alt} title={t(`items.${data.id}.title`)} text={t(`items.${data.id}.text`)} texttime={t(`items.${data.id}.time`)} ></NotificationBox>
                    ))}
                        
                </div>
            }
        
      </div>
    </div>
  )
}
