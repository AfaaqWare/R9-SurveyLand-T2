import NavLinks from "./NavLinks";
import NavActions from "./NavActions";

type Props = {
  onClose: () => void;
};

export default function MobileMenu({ onClose }: Props) {
  return (
    <div className="lg:hidden flex flex-col gap-4 pt-4 pb-2">
      <NavLinks className="flex flex-col gap-4" onLinkClick={onClose} />
      <NavActions className="flex flex-col gap-4" onLinkClick={onClose} />
    </div>
  );
}