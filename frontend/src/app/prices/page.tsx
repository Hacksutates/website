import type { Metadata } from "next";
import Link from "next/link";
import { Benefits } from "@/components/Benefits";
import { Icon } from "@/components/Icon";
import { PriceCard } from "@/components/PriceCard";
import { Ripple } from "@/components/Ripple";
import { profile } from "@/data/links";
import { services } from "@/data/prices";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Услуги и цены",
  description: "Разовая терапия, пакет терапии и медитации онлайн: форматы и стоимость.",
};

export default function PricesPage() {
  return (
    <main className={styles.page}>
      <Link href="/" className={`pressable ${styles.back}`}>
        <Ripple />
        <Icon name="arrowLeft" size={18} />
        Назад
      </Link>

      <header className={styles.header}>
        <p className={styles.eyebrow}>{profile.name}</p>
        <h1 className={styles.title}>Консультации и терапия</h1>
        <p className={styles.subtitle}>{profile.tagline}</p>
      </header>

      <Benefits />

      <section className={styles.services} aria-label="Услуги">
        {services.map((service) => (
          <PriceCard key={service.id} {...service} />
        ))}
      </section>

      <p className={styles.footer}>Все встречи проходят онлайн, из любой точки мира.</p>
    </main>
  );
}
