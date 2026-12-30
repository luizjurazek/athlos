import styles from "./StatusScreen.module.css";

/** Full-screen message for a page that cannot be shown (error or 404). */
export function StatusScreen({
  title,
  message,
  children,
}: {
  title: string;
  message: string;
  children: React.ReactNode;
}) {
  return (
    <main className={styles.screen}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>{children}</div>
    </main>
  );
}
