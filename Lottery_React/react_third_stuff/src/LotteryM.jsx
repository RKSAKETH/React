import { useState } from "react"
import './Lottery.css'
import { generateTicket , calcSum} from "./helper.js"

export default function LotteryM() {
    let [ticket , setTicket] = useState([0,0,0])
    let [isWinning , setIsWinning] = useState(false)

    let handleOnClick = () =>{
        let newNumber = generateTicket(3)
        setTicket(newNumber)
        let sum = calcSum(newNumber)
        setIsWinning(sum === 15)
    }

    return (
        <div>
            <h1>Lottery Game</h1>
            <div className="ticket">
                <span className="ticketNumbers">{ticket[0]}</span>
                <span className="ticketNumbers">{ticket[1]}</span>
                <span className="ticketNumbers">{ticket[2]}</span>
            </div>
            <button onClick={handleOnClick} >Buy Ticket</button>
            <h1>{isWinning ? "You Won !" : ""}</h1>
        </div>
        
    )
}