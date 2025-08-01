import styles from "./App.module.css"; //css ko kud import kartay haen // component wo sugggest kar deta hy and state ka import automatically page my a gata hy.
import Display from "./components/display";
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";

const App = () => {
  //      variable             function that change that variable
  const [calculatedExpression, setcalculatedExpression] = useState(""); //direct destructuring
  const buttonsNames = [
    // array of buttons name
    // format y>>select all >riht click>format document wit>pretieer
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  const handlecalculation = (buttonName) => {
    if (buttonName === "C") {
      setcalculatedExpression(""); //ya actual my apnay state kay variable ki value fix kar kay poray commponent ko repaint kar ra hy
    } else if (buttonName === "=") {
      const result = eval(calculatedExpression); // give answer of expression
      setcalculatedExpression(result);
    } else {
      // expression to b calculated ko ikhaaha kartay gao
      const newcalculatedExpression = calculatedExpression + buttonName;
      setcalculatedExpression(newcalculatedExpression); //hr dafa button click hota hy to function chlata hy or yahan is stae kay function ki waja sy app wala pora component repaint hota hy
    }
  };
  return (
    <div className={styles.container}>
      <Display Result={calculatedExpression}></Display>
      {/* props   function    ctrl+rightclick on tag and go to that component*/}
      <ButtonsContainer
        buttonsNamesArray={buttonsNames} // pass props
        handlecalculationfunction={handlecalculation} // pass function
      ></ButtonsContainer>
    </div>
  );
};
export default App;
