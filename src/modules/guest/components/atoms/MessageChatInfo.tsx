import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Card } from "@/shared/components/ui/card";
import { cn } from "@/lib/utils";
import { MessageChatInfoProps } from "../../types/messagesTypes";

export default function MessageChatInfo({
    senderName,
    lastMessage,
    time,
    avatarSrc,
    avatarFallback,
    unreadCount = 0,
    isOnline = false,
    onClick,
    isActive = false,
}: MessageChatInfoProps) {
    return (
        <Card
            onClick={onClick}
            className={cn(
                "flex flex-row items-start gap-2 cursor-pointer select-none py-4 px-5 w-full max-w-2xl rounded-2xl border bg-transparent border-gold/60",
                "hover:bg-gray-200/40 transition-colors duration-150",
                isActive && "bg-gray-200"
            )}
        >
            {/* ── Avatar + Online Badge ── */}
            <div className="relative shrink-0">
                <Avatar className="size-12">
                    <AvatarImage src={avatarSrc} alt={senderName} />
                    <AvatarFallback className="bg-gold text-white text-sm font-medium">
                        {avatarFallback ?? senderName.slice(0, 2)}
                    </AvatarFallback>
                </Avatar>

                {isOnline && (
                    <span className="absolute bottom-0 left-0 size-3 rounded-full bg-green-500 border-2 border-white" />
                )}
            </div>

            <div className="flex flex-1 flex-col gap-3 overflow-hidden">
                <p className="text-sm font-semibold text-blue truncate">
                    {senderName}
                </p>
                <p className="text-gold-dark truncate  leading-relaxed">
                    {lastMessage}
                </p>
            </div>

            <div className="flex flex-col items-center gap-2 shrink-0">
                <span className="font-bold text-blue whitespace-nowrap">
                    {time}
                </span>

                {unreadCount > 0 && (
                    <Badge className="size-7 px-1.5 flex items-center justify-center rounded-full bg-gold text-blue leading-none">
                        {unreadCount}
                    </Badge>
                )}
            </div>
        </Card>
    );
}