import { benefits } from "@/data/prices";
import { Icon } from "./Icon";
import styles from "./Benefits.module.css";

export function Benefits() {
  return (
    <ul className={styles.list}>
      {benefits.map((item) => (
        <li key={item.title} className={styles.item}>
          <span className={styles.icon}>
            <Icon name={item.icon} />
          </span>
          {item.title}
        </li>
      ))}
    </ul>
  );
}
