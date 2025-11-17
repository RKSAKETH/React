import { useState } from "react";

export default function Lottery() {
    let [ticketNumber, setTicketNumber] = useState(100);
    let [isLottery, setIsLottery] = useState(false);

    function sumOfDigits(num) {
        return num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    }

    let handleOnClick = () => {
        let newNumber = Math.floor(Math.random() * 901) + 100;
        setTicketNumber(newNumber);

        let sum = sumOfDigits(newNumber);
        setIsLottery(sum === 15); 
    };

    return (
        <div>
            <h1>{isLottery ? "Congratulations! You Won!" : "Sorry! You Lost"}</h1>
            <h4>Lottery Ticket: {ticketNumber}</h4>
            <button onClick={handleOnClick}>Get New Ticket</button>
        </div>
    );
}
