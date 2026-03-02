import WaveChart from "@/ui/components/wavechart/WaveChart";
import StatsCards from "@/ui/components/statcart/StatCart";
import Avatar from "@/ui/components/avatar/Avatar";
import styles from "./dashboard.module.scss";

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
  <div className={styles.left}>
    <Avatar />

    <div className={styles.text}>
      <h1 className={styles.title}>
        Xoş gəldiniz, <strong>Leyla</strong>
      </h1>
      <p className={styles.subtitle}>
        Bu gün üçün filial icmalı.
      </p>
    </div>
  </div>

  <button className={styles.button}>+ Yeni Filial</button>
</div>

      <StatsCards />

      

      <WaveChart />
    </div>
  );
}