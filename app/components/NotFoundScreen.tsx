import Link from "next/link";
import { StatusScreen } from "./StatusScreen";
import styles from "./StatusScreen.module.css";

export function NotFoundScreen() {
  return (
    <StatusScreen title="Página não encontrada" message="O endereço não existe ou o item foi excluído.">
      <Link className={styles.primary} href="/dashboard">
        Ir para Hoje
      </Link>
    </StatusScreen>
  );
}
