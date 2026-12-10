import React from "react";
import PathCard from "../../molecules/home/PathCard";
import { pathData } from "@/modules/guest/utils/userPathData";

export default function UserPath() {
  

  return (
    <>
      <div className="mb-10 md:mx-8 mx-4">
        <div className="mb-3">
          <h2 className="font-bold text-[32px]">مسار المستخدم</h2>
          <p className="text-[22px] text-primary">
            حلول ذكية لكل احتياجاتك العقارية تحت سقف واحد
          </p>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-6 lg:gap-8 lg:flex-nowrap">
          {pathData.map((item) => {
            return <PathCard key={item.id} cardData={item} />;
          })}
        </div>
      </div>
    </>
  );
}
