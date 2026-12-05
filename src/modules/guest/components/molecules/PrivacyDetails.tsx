import { ClipboardList } from "lucide-react";
import Privacycontainer from "../atoms/privacycontainer";

export default function PrivacyDetails() {
  return (
    <div className="privacy-details mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
      <Privacycontainer title="dataCollection" />
      <Privacycontainer title="dataUsage" />
      <Privacycontainer title="dataSharing" />
      <Privacycontainer title="security" />

      <Privacycontainer title="userRights" />
      <Privacycontainer title="cookies" />
      <Privacycontainer title="dataCollection" icon={<ClipboardList className="h-4 w-4 text-[#B9A666]" />} />
      <Privacycontainer title="retention" />
    </div>
  );
}