import { useTranslations } from "next-intl";
import Text from "../../../../shared/components/atoms/Text";
import Title from "../../../../shared/components/atoms/Title";
import {BadgeCheck} from "@/assets/icons/icons"

interface props{
  title :string
}
export default function NotificationInfo({title}:props) {
  const t=useTranslations("user.notifications")
  return (
    <div className="flex gap-3 sm:gap-4 md:gap-5 items-start">
      <div className="bg-gradient-to-r from-[#B9A666] to-[#6F643D] mt-1 sm:mt-2 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 shrink-0 rounded-full flex items-center justify-center">
          <Title variant="white" size="sm">{title.charAt(0) || ""}</Title>
      </div>
      <div className="flex flex-col gap-2 sm:gap-3 min-w-0  ">
          <Title className="ds-text-bold break-words" >{title}</Title>
          <div className="flex gap-2 sm:gap-5 items-center ds-text-primary-brand">
              <BadgeCheck />
              <Text color="main">{t("verified")}</Text>
          </div>
      </div>
    </div>
  )
}
