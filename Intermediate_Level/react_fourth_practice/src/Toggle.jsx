import { useState } from 'react'

export default function Toggle(){
    let [move , setMove] = useState(false)
    let handleClick = () =>{
        setMove((prevVal) => (!prevVal))
    }

    return (
        <div>
            { move ? <h1>OFF</h1> : <h1>ON</h1>}
            {move ?  <button onClick={handleClick} >ON</button> :  <button onClick={handleClick} >OFF</button>}
        </div>
        
    )
}
