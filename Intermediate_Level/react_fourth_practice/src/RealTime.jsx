import { useState } from "react"

export default function RealTime() {

    let [value , setValue] = useState("")
    let handleChange = (e) =>{
        setValue(e.target.value)
    }
    return (
        <div>
            <label>Enter Text :</label>
            <input type="text" onChange={handleChange}></input>
            <br/><br/><br/>

            <p>{value}</p>
        </div>
    )
}