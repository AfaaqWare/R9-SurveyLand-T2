import { ProjectCardProps } from "@/modules/guest/types/projects/types";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { LocationEdit } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function ProjectCard({ project }: { project: ProjectCardProps }) {
    const t = await getTranslations('guest.projects.projectCard')
    return (
        <Card className="h-full gap-0 overflow-hidden rounded-2xl border border-gold bg-card py-0 shadow-none ring-0 transition-shadow duration-300 group-hover:shadow-lg">
            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted">
                {project.imageUrl ? (
                    <Image
                        src={project.imageUrl ?? ''}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full bg-muted" aria-hidden="true" />
                )}
                {project.isUnderConstruction && (
                    <span className={`absolute start-4 top-4 rounded-full px-3 py-1 text-sm font-extrabold shadow-sm bg-blue text-gold`}>
                        {project.isUnderConstruction ? t('underConstruction') : t('ready')}
                    </span>
                )}
            </div>
            <CardContent className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex flex-1 flex-col gap-2  pb-3 font-bold">
                    <h3 className="text-2xl text-blue-dark">{project.price}</h3>

                    <p className="text-[18px] text-field-text">
                        {project.title}
                    </p>

                    <div className="flex items-center gap-2">
                        <LocationEdit className="size-4" />
                        <span className="text-[14px] font-semibold text-field-text">
                            {project.location}
                        </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 items-center border-t border-[#E0E2E7] pt-3 text-center text-sm font-medium text-field-text">
                        <span>{project.roomsNumber} {t('rooms')}</span>

                        <span className="border-x border-[#E0E2E7]">
                            {project.bathroomsNumber} {t('bathrooms')}
                        </span>

                        <span>{project.space} {t('m2')}</span>
                    </div>
                </div>

                <Button className="rounded-md bg-blue p-5 text-[18px] font-bold text-blue-light outline outline-[#C4C6CF]">
                    {t('viewDetails')}
                </Button>
            </CardContent>
        </Card >
    )
}
