import { LinkButton } from "@/components/LinkButton";
import { links, profile } from "@/data/links";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.avatar} aria-hidden="true">
          {profile.initials}
        </div>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.tagline}>{profile.tagline}</p>
      </header>

      <nav className={styles.links} aria-label="Контакты и ссылки">
        {links.map((link) => (
          <LinkButton key={link.href} {...link} />
        ))}
      </nav>

      <p className={styles.footer}>Онлайн · Конфиденциально · Бережно</p>
    </main>
  );
}
