import styles from "./Display.module.css";

const Display = ({ Result }) => {
  return (
    <input className={styles.inputBox} type="text" value={Result} readOnly />
  );
};

export default Display;
