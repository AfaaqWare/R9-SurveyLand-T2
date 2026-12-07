"use client";
import { useState, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";
import { Camera,  Smile, Plus, Play } from "lucide-react";
import { DEFAULT_MESSAGES } from "../../utils/TestMessage";
import { ContactChatCardProps } from "../../types/messagesTypes";
import { MessageBubble } from "../atoms/MessageBubble";

export default function ContactChatCard({
    contactName,
    contactAvatarSrc,
    contactAvatarFallback,
    isOnline = false,
    messages = DEFAULT_MESSAGES,
    onSendMessage,
    className,
}: ContactChatCardProps) {
    const [inputValue, setInputValue] = useState("");
    const bottomRef = useRef<HTMLDivElement>(null);


    return (
        <Card
            className={cn(
                "flex flex-col overflow-hidden bg-gold/10 border border-gold h-full rounded-2xl",
                className
            )}
        >
            <CardHeader className="flex flex-row items-center gap-3 px-5 py-4   shrink-0">
                <div className="relative shrink-0">
                    <Avatar className="size-12">
                        <AvatarImage src={contactAvatarSrc} alt={contactName} />
                        <AvatarFallback className="bg-gold text-white text-sm font-medium">
                            {contactAvatarFallback ?? contactName.slice(0, 2)}
                        </AvatarFallback>
                    </Avatar>
                    {isOnline && (
                        <span className="absolute bottom-0 left-0 size-3 rounded-full bg-green-500 border-2 border-white" />
                    )}
                </div>
                <p className="text-base font-semibold text-[#2C2C2C]">{contactName}</p>

            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4 scroll-smooth">
                {/* {messages.map((msg) => (
                    <MessageBubble key={msg.id} msg={msg} />
                ))} */}
                <div ref={bottomRef} />
            </CardContent>

            <CardFooter className="px-4 py-3 border-t border-[#E0D8C8] bg-[#F5F0E8] shrink-0">
                <div className="flex items-center gap-3 w-full bg-white/60 rounded-full border border-[#D6C9A8] px-4 py-2">

                    <Button className="shrink-0 text-blue bg-blue/10 hover:text-blue border border-blue transition-colors">
                        <Plus className="size-5" />
                    </Button>
                    <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="اكتب رسالتك هنا..."
                        className="flex-1 border-none bg-transparent shadow-none focus-visible:ring-0 text-sm text-[#2C2C2C] placeholder:text-[#9A8F7A] text-right"
                    />

                    <Button className="shrink-0 text-blue bg-transparent hover:text-blue transition-colors">
                        <Camera className="size-5" />
                    </Button>
                    <Button className="shrink-0 text-blue bg-transparent hover:text-blue transition-colors">
                        <Smile className="size-5" />
                    </Button>

                    <Button
                        size="icon"
                        className="shrink-0 size-9  rounded-full bg-blue/10 border border-blue hover:bg-[#2e3a55] text-white transition-colors"
                    >
                        <Play className="size-4  text-blue" />
                    </Button>

                </div>
            </CardFooter>
        </Card>
    );
}