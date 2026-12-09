import { ProjectCardProps } from "@/modules/guest/types/projects/types"
import ProjectCard from "../../molecules/projects/ProjectCard"
import { projectCard } from "@/assets/images/images"

export default function ProjectsCardSection() {
    // Test Data
    const initData: ProjectCardProps[] = [
        {
            imageUrl: projectCard.src,
            title: "فيلا مودرن في التجمع الخامس",
            location: "القاهرة، حي النرجس",
            price: "28,450,000 ج.م",
            roomsNumber: 3,
            bathroomsNumber: 2,
            space: 150,
            isUnderConstruction: true
        },
        {
            imageUrl: projectCard.src,
            title: "فيلا مودرن في التجمع الخامس",
            location: "القاهرة، حي النرجس",
            price: "28,450,000 ج.م",
            roomsNumber: 3,
            bathroomsNumber: 2,
            space: 150,
            isUnderConstruction: false
        },
    ]
    return (
        <section className="mt-20 container flexSection space-y-5 ">
            <div className="flex justify-between items-center ">
                <h2 className="text-2xl font-black text-[#27282A]">
                    المشاريع المتاحة (1)
                </h2>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
                {initData.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    )
}
