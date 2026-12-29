import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import styles from "../shop.module.css";

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <main className={styles.page}>
      <Link href="/shop">← Все практики</Link>
      <h1 className={styles.title}>{product.title}</h1>
      <p className={styles.text}>{product.description}</p>
      <h2>Что входит</h2>
      <ul className={styles.items}>
        {product.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>Плюсы и комфорт</h2>
      <ul className={styles.items}>
        {product.perks.map((perk) => (
          <li key={perk}>{perk}</li>
        ))}
      </ul>
      <p className={styles.price}>{product.price}</p>
      <a
        className={styles.buy}
        href={`https://wa.me/77473838726?text=${encodeURIComponent(
          `Здравствуйте! Хочу приобрести «${product.title}» (${product.price}).`,
        )}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Связаться с менеджером для покупки
      </a>
    </main>
  );
}
