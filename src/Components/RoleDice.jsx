import { useState } from "react";
import styled from "styled-components";
function RoleDice({ currentDice, roleDice}) {
    
   

    return (
        <DiceContainer>
            <div className = "Dice" onClick = {roleDice}>
                <img src = {`/images/Dices/Dice${currentDice}.png`}/>
            </div>
            <p>Click On Dice To Roll</p>
        </DiceContainer>
    );
}

export default RoleDice;

const DiceContainer = styled.div `
display : flex;
flex-direction : column;
align-items : center;

.Dice {
    cursor : pointer;
}

p{
    font-size : 18px;

}
    
`