import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { cn } from "@/lib/utils";
import { CheckCheck } from "lucide-react";
import { Message } from "../../types/messagesTypes";


export function MessageBubble({ msg }: { msg: Message }) {
    if (msg.isSent) {
        // ── Sent ──
        return (
            <div className="flex flex-col items-end gap-1">
                <div className="flex items-end gap-2">
                    <div
                        className={cn(
                            "px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-3xs text-sm text-white leading-relaxed",
                            "bg-[#3B4A6B]"
                        )}
                    >
                        {msg.content}
                    </div>
                    {/* sent messages don't show avatar per design */}
                </div>
                <div className="flex items-center gap-1 pr-1">
                    <span className="text-[11px] text-[#9A8F7A]">{msg.time}</span>
                    {msg.isRead !== undefined && (
                        <CheckCheck
                            className={cn(
                                "size-3.5",
                                msg.isRead ? "text-blue-500" : "text-gray-400"
                            )}
                        />
                    )}
                </div>
            </div>
        );
    }

    // ── Received ──
    return (
        <div className="flex items-end gap-2">
            <Avatar className="size-9 shrink-0">
                <AvatarImage src={msg.senderAvatar} />
                <AvatarFallback className="bg-gold text-white text-xs font-medium">
                    {msg.senderFallback ?? "??"}
                </AvatarFallback>
            </Avatar>

            <div className="flex flex-col gap-1 items-start">
                <span className="text-[11px] text-[#9A8F7A] pl-1">{msg.time}</span>
            </div>
        </div>
    );
}