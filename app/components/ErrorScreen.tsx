"use client";

import Link from "next/link";
import { useEffect } from "react";
import { StatusScreen } from "./StatusScreen";
import styles from "./StatusScreen.module.css";

export function ErrorScreen({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen title="Algo deu errado" message="Não deu para carregar esta tela. Tente de novo.">
      <button type="button" className={styles.primary} onClick={() => retry()}>
        Tentar de novo
      </button>
      <Link className={styles.secondary} href="/dashboard">
        Ir para Hoje
      </Link>
    </StatusScreen>
  );
}
