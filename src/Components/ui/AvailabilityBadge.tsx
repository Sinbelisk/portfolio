import styles from "../../Styles/Components/ui/AvailabilityBadge.module.css";

interface AvailabilityBadgeProps {
  available: boolean;
  className?: string;
}

function AvailabilityBadge({ available, className }: AvailabilityBadgeProps) {
  if (!available) return null;

  return (
    <span className={className ? `${styles['availability-badge']} ${className}` : styles['availability-badge']}>
      <span className={styles['availability-badge__dot']} aria-hidden />
      Disponible para trabajar
    </span>
  );
}

export default AvailabilityBadge;
