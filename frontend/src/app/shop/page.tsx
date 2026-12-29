import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import styles from "./shop.module.css";

export const metadata: Metadata = { title: "Практики и медитации" };

export default function ShopPage() {
  return (
    <main className={styles.page}>
      <Link href="/">← Назад</Link>
      <h1 className={styles.title}>Практики и медитации</h1>
      <div className={styles.list}>
        {products.map((p) => (
          <article key={p.id} className={styles.card}>
            <h2>{p.title}</h2>
            <p className={styles.text}>{p.description}</p>
            <ol className={styles.items}>
              {p.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <ul className={styles.items}>
              {p.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <p className={styles.price}>{p.price}</p>
            <Link href={`/shop/${p.id}`} className={`pressable ${styles.buy}`}>
              Подробнее и купить
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
