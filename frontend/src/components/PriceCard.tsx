import Link from "next/link";
import { formatPrice, type Service } from "@/data/prices";
import { Icon } from "./Icon";
import { Ripple } from "./Ripple";
import styles from "./PriceCard.module.css";

export function PriceCard({ id, title, icon, duration, format, description, price, priceRub, priceNote }: Service) {
  return (
    <Link href={`/prices/${id}`} className={`pressable ${styles.card}`}>
      <Ripple />
      <div className={styles.head}>
        <div className={styles.badge}>
          <Icon name={icon} size={26} />
        </div>
        <h2 className={styles.title}>{title}</h2>
      </div>

      <div className={styles.body}>
        <ul className={styles.chips}>
          <li>
            <Icon name="clock" size={16} />
            {duration}
          </li>
          <li>
            <Icon name="monitor" size={16} />
            {format}
          </li>
        </ul>
        <p className={styles.description}>{description}</p>
        <span className={styles.more}>Подробнее и записаться</span>
      </div>

      <div className={styles.price}>
        {price === null ? (
          <span className={styles.pending}>Цена уточняется</span>
        ) : (
          <span className={styles.amount}>{formatPrice(price)}</span>
        )}
        <span className={styles.rub}>{formatPrice(priceRub, "₽")}</span>
        {priceNote && <span className={styles.note}>{priceNote}</span>}
      </div>
    </Link>
  );
}
