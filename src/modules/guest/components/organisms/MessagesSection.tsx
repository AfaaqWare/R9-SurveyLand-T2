"use client";
import { useState } from "react";
import { MessageChatInfoProps } from "../../types/messagesTypes";
import MessagesChatContacts from "../molecules/MessagesChatContacts";
import ContactChatCard from "../molecules/ContactChatCard";
import { messagesContact } from "../../utils/MessagesContactTest";

export default function MessagesSection() {
    const [activeContact, setActiveContact] = useState<MessageChatInfoProps>(
        messagesContact[0]
    );
    return (
        <section className="container">
            <div className="grid grid-cols-2 gap-7 items-start mx-auto">
                <MessagesChatContacts
                    contacts={messagesContact}
                    activeContactId={activeContact.id}
                    onSelectContact={(contact) => setActiveContact(contact)}
                />
                <ContactChatCard
                    contactName={activeContact.senderName}
                    contactAvatarSrc={activeContact.avatarSrc}
                    contactAvatarFallback={activeContact.avatarFallback}
                    isOnline={activeContact.isOnline}
                />
            </div>
        </section>
    );
}