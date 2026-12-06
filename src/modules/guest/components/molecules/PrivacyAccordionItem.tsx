import { Plus, X } from "lucide-react";
import Text from "../../../../shared/components/atoms/Text";

interface Props {
  text: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function PrivacyAccordionItem({ text, isOpen, onToggle, children }: Props) {
  return (
    <div className="bg-white border ds-border-muted ds-radius-md overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex justify-between items-center p-5"
        aria-expanded={isOpen}
      >
        <Text weight="bold">{text}</Text>

        {isOpen ? (
          <X className="ds-text-error " />
        ) : (
          <Plus className="ds-text-primary-brand" />
        )}
      </button>

      {isOpen && <div className="p-5 pt-0">{children}</div>}
    </div>
  );
}

export default PrivacyAccordionItem;
