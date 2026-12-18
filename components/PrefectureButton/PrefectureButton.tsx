import styles from './PrefectureButton.module.css';

type PrefectureButtonProps = {
  label: string;
  onClick: () => void;
};

export default function PrefectureButton({ label, onClick }: PrefectureButtonProps) {
  return (
    <button type="button" className={styles.btn} onClick={onClick}>
      {label}
    </button>
  );
}
