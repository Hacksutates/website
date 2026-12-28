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
      {product.note && <p>{product.note}</p>}
      <ul className={styles.items}>
        {product.items.map((item) => (
          <li key={item}>{item}</li>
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
