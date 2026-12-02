import Text from "../atoms/Text";

interface Props {
  title: string;
  text: string;
}

function UserCard({ title, text }: Props) {
  return (
    <div
      className="
                border
                ds-border-primary
                ds-radius-lg  
                p-6  my-2  "
    >
      <Text size="md" weight="medium" className="mb-2" color="white">
        {title}
      </Text>

      <Text size="sm" color="white" weight="regular">
        {text}
      </Text>
    </div>
  );
}
export default UserCard;
