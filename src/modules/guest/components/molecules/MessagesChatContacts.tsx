import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import SearchFilter from "../atoms/SearchFilter";
import MessageChatInfo from "../atoms/MessageChatInfo";
import { MessagesChatContactsProps } from "../../types/messagesTypes";
import { messagesContact } from "../../utils/MessagesContactTest";

export default function MessagesChatContacts({
    contacts = messagesContact,
    activeContactId,
    onSelectContact,
}: MessagesChatContactsProps) {
    return (
        <Card className="flex flex-col py-5 px-2 gap-6 justify-start bg-gold/10 border border-gold h-full rounded-2xl">
            <CardHeader>
                <SearchFilter />
            </CardHeader>

            <CardContent className="flex flex-col flex-1 gap-5">
                {contacts.map((contact) => (
                    <MessageChatInfo
                        key={contact.id}
                        {...contact}
                        isActive={contact.id === activeContactId}
                        onClick={() => onSelectContact?.(contact)}
                    />
                ))}
            </CardContent>
        </Card>
    );
}
