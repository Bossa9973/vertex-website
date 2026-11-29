import { cn } from "@/lib/utils";
import styles from "./backdrop.module.css";

interface BackdropProps {
  className?: string;
}

/**
 * Theme-reactive atmospheric backdrop for the pinned opening scene.
 * Reads --p, --intro, and --exit from the parent sticky stage for zero-JS GPU parallax
 * and adapts automatically across cobalt, editorial (light), cyber, and obsidian themes.
 */
export function Backdrop({ className }: BackdropProps) {
  return (
    <div className={cn(styles.backdrop, className)} aria-hidden="true">
      <div className={styles.grid} />
      <div className={styles.primaryGlow} />
      <div className={styles.secondaryGlow} />
      <div className={styles.horizon} />
      <div className={styles.grain} />
    </div>
  );
}
