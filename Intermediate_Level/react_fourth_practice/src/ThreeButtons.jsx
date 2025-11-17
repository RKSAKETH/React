import { useState } from "react"

export default function ThreeButtons(){
    let [Last , setLast] = useState("")

    let handleClick = (e) => {
        setLast((currLast) => {
            return e.target.textContent
        })
    }

    return (
        <div>
            <h3>The Last Button To Be Clicked : {Last}</h3>
            <button onClick={handleClick}>A</button>&nbsp;&nbsp;
            <button onClick={handleClick}>B</button>&nbsp;&nbsp;
            <button onClick={handleClick}>C</button>&nbsp;&nbsp;
        </div>
    )
}