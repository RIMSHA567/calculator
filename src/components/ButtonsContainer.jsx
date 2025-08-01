import styles from "./ButtonsContainer.module.css";
// accept both props and funcyion
const ButtonsContainer = ({ buttonsNamesArray, handlecalculationfunction }) => {
  return (
    <div className={styles.buttonsContainer}>
      {buttonsNamesArray.map((buttonName) => (
        <button
          className={styles.buttonBox}
          onClick={() => {
            // when u have to set arguments in function use arraow method
            handlecalculationfunction(buttonName);
          }}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
