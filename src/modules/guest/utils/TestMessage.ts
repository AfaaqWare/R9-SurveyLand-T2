import { Message } from "../types/messagesTypes";

export const DEFAULT_MESSAGES: Message[] = [
    {
        id: "1",
        content: "الحمدلله بخير",
        time: "09:42 ص",
        isSent: true,
        isRead: true,
        type: "text",
    },
    {
        id: "2",
        content: "السلام عليكم  بسأل بخصوص شقة التجمع الخامس",
        time: "09:42 ص",
        isSent: false,
        type: "text",
        senderFallback: "HA",
    },
    {
        id: "3",
        content: "نعم",
        time: "09:48 ص",
        isSent: false,
        type: "text",
        senderFallback: "HA",
    },
    {
        id: "4",
        content: "كيف الوضع عندكم",
        time: "09:50 ص",
        isSent: true,
        isRead: true,
        type: "text",
    },
    {
        id: "5",
        content: "الشقة مساحتها ممتازه و موقعها مميزه عايز انزل اشوفها-- !",
        time: "10:05 ص",
        isSent: false,
        type: "text",
        senderFallback: "HA",
    },
    {
        id: "6",
        content: "",
        time: "10:12 ص",
        isSent: false,
        type: "voice",
        voiceDuration: "0:32",
        senderFallback: "HA",
    },
];