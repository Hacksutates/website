import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, services } from "@/data/prices";
import styles from "../../shop/shop.module.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return services.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: services.find((s) => s.id === id)?.title };
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const service = services.find((s) => s.id === id);
  if (!service) notFound();

  const price = `${formatPrice(service.price!)} / ${formatPrice(service.priceRub, "₽")}`;
  const message = `Здравствуйте! Хочу записаться: «${service.title}», ${service.duration} (${price}).`;

  return (
    <main className={styles.page}>
      <Link href="/prices">← Все услуги</Link>
      <h1 className={styles.title}>{service.title}</h1>
      <p>
        {service.duration}, {service.format.toLowerCase()}
      </p>
      <p className={styles.text}>{service.description}</p>
      <h2>Плюсы и комфорт</h2>
      <ul className={styles.items}>
        {service.perks.map((perk) => (
          <li key={perk}>{perk}</li>
        ))}
      </ul>
      <p className={styles.price}>{price}</p>
      <a
        className={styles.buy}
        href={`https://wa.me/77473838726?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Связаться с менеджером
      </a>
    </main>
  );
}
