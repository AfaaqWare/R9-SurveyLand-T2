"use client"

import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import OurTeamBox from "../../molecules/about/OurTeamBox";
import { teambox } from "@/modules/guest/utils/OyrTeamData";
import { useTranslations } from "next-intl";




export default function OurTeam() {

    const t= useTranslations("guest.home.ourteam")
  return (
    <div className="ds-bg-blue-light text-center flex flex-col gap-3 py-6 md:py-8 lg:py-10 " >
        <Title className=" ds-font-extrabold">{t("title")}</Title>
        <Text className="ds-font-regular  ">{t("description")}</Text>
        <div className=" ds-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-5  mx-auto">
            {teambox.map((team)=>{
                const name = t(`members.${team.id}.name`)

                return <OurTeamBox key={team.id} src={team.src} alt={name} title={name} text={t(`members.${team.id}.role`)} />
                
            })}

        </div>
        
    </div>
  )
}
