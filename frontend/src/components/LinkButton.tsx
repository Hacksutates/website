import Link from "next/link";
import type { ProfileLink } from "@/data/links";
import { Icon } from "./Icon";
import { Ripple } from "./Ripple";
import styles from "./LinkButton.module.css";

export function LinkButton({ label, hint, href, icon, primary }: ProfileLink) {
  const className = `pressable ${styles.button} ${primary ? styles.primary : ""}`;
  const content = (
    <>
      <Ripple />
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        <span className={styles.hint}>{hint}</span>
      </span>
      <span className={styles.arrow}>
        <Icon name="arrowRight" size={18} />
      </span>
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}
