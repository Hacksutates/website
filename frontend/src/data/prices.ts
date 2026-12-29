import type { IconName } from "@/components/Icon";

export type Service = {
  id: string;
  title: string;
  icon: IconName;
  duration: string;
  format: string;
  description: string;
  /** Price in tenge. `null` shows "Цена уточняется". */
  price: number | null;
  priceRub: number;
  /** Small text under the price, e.g. "за 5 встреч". */
  priceNote?: string;
};

// TODO: check durations.
export const services: Service[] = [
  {
    id: "single",
    title: "Разовая терапия",
    icon: "lotus",
    duration: "60 минут",
    format: "Онлайн",
    description:
      "Глубокая работа с вашим запросом: чувства, телесные реакции, внутренние конфликты и повторяющиеся сценарии. Чтобы не только понять происходящее, но и начать его менять.",
    price: 25000,
    priceRub: 5000,
    priceNote: "за встречу",
  },
  {
    id: "package-3",
    title: "Пакет терапии",
    icon: "layers",
    duration: "3 встречи по 60 минут",
    format: "Онлайн",
    description:
      "Короткий курс из трёх встреч, чтобы последовательно разобрать запрос и закрепить первые изменения.",
    price: 75000,
    priceRub: 15000,
    priceNote: "за пакет",
  },
  {
    id: "package",
    title: "Пакет терапии",
    icon: "layers",
    duration: "5 встреч по 60 минут",
    format: "Онлайн",
    description:
      "Для тех, кто готов к регулярной и более глубокой работе. Серия встреч помогает идти последовательно и закреплять изменения.",
    price: 125000,
    priceRub: 25000,
    priceNote: "за пакет",
  },
  {
    id: "meditation",
    title: "Медитация",
    icon: "moon",
    duration: "40 минут",
    format: "Онлайн",
    description:
      "Мягкая практика, которая помогает замедлиться, вернуться в тело и восстановить внутреннюю опору. Подходит и тем, кто пробует впервые.",
    price: 25000,
    priceRub: 5000,
    priceNote: "за практику",
  },
];

export const benefits: { icon: IconName; title: string }[] = [
  { icon: "sprout", title: "Индивидуальный подход" },
  { icon: "heart", title: "Конфиденциально и безопасно" },
  { icon: "user", title: "Опыт и бережность" },
  { icon: "cap", title: "Современные методы" },
];

export function formatPrice(price: number, currency = "₸") {
  return `${new Intl.NumberFormat("ru-RU").format(price)} ${currency}`;
}
