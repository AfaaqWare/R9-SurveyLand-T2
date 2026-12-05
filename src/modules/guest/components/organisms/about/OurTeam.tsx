import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import OurTeamBox from "../../molecules/OurTeamBox";
import team1 from "@/assets/images/team1.svg"
import team2 from "@/assets/images/team2.svg"
import team3 from "@/assets/images/team3.svg"
import team4 from "@/assets/images/team4.svg"
import team5 from "@/assets/images/team5.svg"



export default function OurTeam() {

    const teambox=[
        {src:team1,alt:"team1",title:"نور الهدى",text:"مديرة التسويق"},
        {src:team2,alt:"team2",title:"مصطفي محمد",text:"مدير الأنتاج"},
        {src:team3,alt:"team3",title:"كريم نبيل",text:"مدير التقنية"},
        {src:team4,alt:"team4",title:"سارة منصور",text:"مديرة المنتج"},
        {src:team5,alt:"team5",title:"أحمد الشرقاوي",text:"المدير التنفيذي"},
    ]
  return (
    <div className="ds-bg-blue-light text-center flex flex-col gap-3 py-6 md:py-8 lg:py-10 " >
        <Title className=" ds-font-extrabold">فريقنا</Title>
        <Text className="ds-font-regular  ">العقول التي تُديرها شغف العقارات والتقنية</Text>
        <div className=" ds-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-5  mx-auto">
            {teambox.map((team,id)=>(
                
                <OurTeamBox key={id} src={team.src} alt={team.alt} title={team.title} text={team.text} />
                
            ))}

        </div>
        
    </div>
  )
}
