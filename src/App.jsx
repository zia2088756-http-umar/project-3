import styled from "styled-components";
import StartGame from "./Components/StartGame";
import GamePlay from "./Components/GamePlay";
import { useState } from "react";

const Button = styled.button`
  background-color: black;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;


function App() {
  const [isGameStarted , setIsGameStarted] = useState (false);

  const toggleGamePlay = () => {
    setIsGameStarted ((prev) => !prev);
  }
  return (
    <>
    {isGameStarted ? <GamePlay/> : <StartGame toggle = {toggleGamePlay}/>}
    </>
  );
}

export default App;
