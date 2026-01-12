"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

type Item = {
  key: string;
  title: string;
  value: number;
  currency: string;
  changePct?: number;
  buy?: number;
  sell?: number;
  source: string;
};

type Group = {
  id: string;
  title: string;
  items: Item[];
};

type Payload = {
  updatedAt: string;
  groups: Group[];
};

const fmt = (n: number) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(n);

const pct = (n?: number) =>
  n == null ? "-" : `${n > 0 ? "+" : ""}${n.toFixed(2)}%`;

export default function Page() {
  const [data, setData] = useState<Payload | null>(null);

  useEffect(() => {
    const load = async () => {
      const r = await fetch("/api/prices", { cache: "no-store" });
      setData(await r.json());
    };
    load();
  }, []);

  const flat = useMemo(
    () => (data ? data.groups.flatMap(g => g.items) : []),
    [data]
  );

  const hero = useMemo(() => {
    const wanted = ["GA", "USDTRY", "EURTRY", "XAGUSD", "BTC"];
    return flat.filter(i => wanted.includes(i.key));
  }, [flat]);

  return (
    <main className={styles.container}>
      {/* HEADER */}
      <header className={styles.header}>
        <h1 className={styles.logo}>GramVeri</h1>
        <span className={styles.sub}>Anlık Piyasa Verileri</span>
      </header>

      {/* HERO / ÖNE ÇIKANLAR */}
      <section className={styles.heroGrid}>
        {hero.map(i => (
          <div key={i.key} className={styles.heroCard}>
            <div className={styles.heroTop}>
              <span className={styles.heroTitle}>{i.title}</span>
              <span
                className={
                  i.changePct && i.changePct < 0
                    ? styles.neg
                    : styles.pos
                }
              >
                {pct(i.changePct)}
              </span>
            </div>
            <div className={styles.heroValue}>
              {fmt(i.value)} <span>{i.currency}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ALT BÖLÜMLER */}
      {data?.groups.map(g => (
        <section key={g.id} className={styles.block}>
          <h2 className={styles.blockTitle}>{g.title}</h2>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Varlık</th>
                  <th>Fiyat</th>
                  <th>Değişim</th>
                  <th>Alış</th>
                  <th>Satış</th>
                </tr>
              </thead>
              <tbody>
                {g.items.map(i => (
                  <tr key={i.key}>
                    <td>{i.title}</td>
                    <td>{fmt(i.value)} {i.currency}</td>
                    <td className={i.changePct && i.changePct < 0 ? styles.neg : styles.pos}>
                      {pct(i.changePct)}
                    </td>
                    <td>{i.buy ? fmt(i.buy) : "-"}</td>
                    <td>{i.sell ? fmt(i.sell) : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </main>
  );
}