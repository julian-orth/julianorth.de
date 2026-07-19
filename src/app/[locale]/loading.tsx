import styles from "./Loading.module.css";

export default function LocaleLoading() {
  return (
    <div
      className={styles.routeLoadingFallback}
      role="status"
      aria-live="polite"
    >
      <span className={styles.routeLoadingFallbackDot} />
    </div>
  );
}
