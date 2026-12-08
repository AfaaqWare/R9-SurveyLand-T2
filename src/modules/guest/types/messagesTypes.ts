export interface MessageChatInfoProps {
    id:string
    senderName: string;
    lastMessage: string;
    time: string;
    avatarSrc?: string;
    avatarFallback?: string;
    unreadCount?: number;
    isOnline?: boolean;
    onClick?: () => void;
    isActive?: boolean;
}


export type MessageType = "text" | "voice";

export interface Message {
    id: string;
    content: string;
    time: string;
    isSent: boolean;
    isRead?: boolean;
    type?: MessageType;
    voiceDuration?: string;
    senderAvatar?: string;
    senderFallback?: string;
}

export interface ContactChatCardProps {
    contactName: string;
    contactAvatarSrc?: string;
    contactAvatarFallback?: string;
    isOnline?: boolean;
    messages?: Message[];
    onSendMessage?: (text: string) => void;
    className?: string;
}


export interface MessagesChatContactsProps {
    contacts?: MessageChatInfoProps[];
    activeContactId?: string;
    onSelectContact?: (contact: MessageChatInfoProps) => void;
}
