import styles from './Toast.module.css';

export default function Toast({ shown = false }: { shown?: boolean }) {
  return (
    <div className={`${styles.toast} ${shown ? styles.shown : ''}`} role="status" data-shown={shown}>
      Saved
    </div>
  );
}
