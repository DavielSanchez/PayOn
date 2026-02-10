import { BanknoteArrowDown, BanknoteArrowUp, Landmark, QrCode, ReceiptText } from "lucide-react";

export const initialContacts = [{
        id: 1,
        name: "Alex Johnson",
        bank: "Chase Bank",
        phone: "8097151515",
        image: "https://i.pravatar.cc/150?u=alex",
        color: "bg-orange-100 text-orange-600",
    },
    {
        id: 2,
        name: "Maria Garcia",
        bank: "Bank of America",
        phone: "8097151515",
        image: "https://i.pravatar.cc/150?u=maria",
        color: "bg-blue-100 text-blue-600",
    },
    {
        id: 3,
        name: "Julian Casablancas",
        bank: "PayOn Wallet",
        phone: "8097151515",
        image: null,
        color: "bg-purple-100 text-purple-600",
    },
    {
        id: 4,
        name: "Sophie Chen",
        bank: "Wells Fargo",
        phone: "8097151515",
        image: "https://i.pravatar.cc/150?u=sophie",
        color: "bg-emerald-100 text-emerald-600",
    },
    {
        id: 5,
        name: "Marcus Wright",
        bank: "Digital Bank",
        phone: "8097151515",
        image: "https://i.pravatar.cc/150?u=marcus",
        color: "bg-pink-100 text-pink-600",
    },
];

export const quickActions = [{
        id: "1",
        name: "Send",
        color: "bg-blue-200",
        icon: BanknoteArrowUp,
        path: "/transfer",
    },
    {
        id: "3",
        name: "Receive",
        color: "bg-purple-200",
        icon: BanknoteArrowDown,
        path: "#",
    },
    {
        id: "2",
        name: "Loans",
        color: "bg-red-200",
        icon: Landmark,
        path: "#",
    },
    {
        id: "4",
        name: "Scan",
        color: "bg-pink-200",
        icon: QrCode,
        path: "#",
    },
    {
        id: "5",
        name: "Bills",
        color: "bg-green-200",
        icon: ReceiptText,
        path: "#",
    },
];

export const cards = [{
        id: 1,
        balance: "850.00",
        cardNumber: "2412 7512 3412 3456",
        color: "bg-blue-600",
    },
    {
        id: 2,
        balance: "1,150.00",
        cardNumber: "6542 8812 9012 1122",
        color: "bg-indigo-600",
    },
    {
        id: 3,
        balance: "420.00",
        cardNumber: "1111 2222 3333 4444",
        color: "bg-slate-800",
    },
];

export const activities = [{
        id: "1",
        accountOwnerName: "Daviel",
        type: "in",
        description: "Pago de dinero",
        amount: 300,
    },
    {
        id: "2",
        accountOwnerName: "Juan",
        type: "out",
        description: "Pago de dinero",
        amount: 500,
    },
    {
        id: "3",
        accountOwnerName: "Jose",
        type: "in",
        description: "Pago de dinero",
        amount: 10000,
    },
    {
        id: "4",
        accountOwnerName: "Maria",
        type: "out",
        description: "Pago de dinero",
        amount: 800,
    },
];