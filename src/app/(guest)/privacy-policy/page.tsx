import DataRights from "@/modules/guest/components/organisms/DataRights";
import PrivacyAccordion from "@/modules/guest/components/organisms/PrivacyAccordion";

function page() {
  return (
    <main className="w-full container">
      <PrivacyAccordion />
      <DataRights />
    </main>
  );
}

export default page;
