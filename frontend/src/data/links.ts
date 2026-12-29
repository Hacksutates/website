import type { IconName } from "@/components/Icon";

// Placeholder texts, change them here and both pages update.
export const profile = {
  name: "Татьяна Истаевна",
  initials: "ТИ",
  role: "Психолог",
  tagline: "Больше понимания. Больше опоры. Больше себя.",
};

export type ProfileLink = {
  label: string;
  hint: string;
  href: string;
  icon: IconName;
  primary?: boolean;
};

export const links: ProfileLink[] = [
  {
    label: "Услуги и цены",
    hint: "Форматы и стоимость встреч",
    href: "/prices",
    icon: "sparkle",
    primary: true,
  },
  {
    label: "Практики и медитации",
    hint: "Наборы и программы онлайн",
    href: "/shop",
    icon: "lotus",
  },
  {
    label: "Instagram",
    hint: "@tatyana_ist",
    href: "https://www.instagram.com/tatyana_ist/",
    icon: "instagram",
  },
  {
    label: "Telegram-канал",
    hint: "@psycholog_istaevnaT",
    href: "https://t.me/psycholog_istaevnaT",
    icon: "megaphone",
  },
  {
    label: "Написать в Telegram",
    hint: "@tatyanaistaevna",
    href: "https://t.me/tatyanaistaevna",
    icon: "telegram",
  },
  {
    label: "Написать в WhatsApp",
    hint: "+7 747 383 87 26",
    href: "https://wa.me/77473838726",
    icon: "whatsapp",
  },
];
