import { useState } from "react"

export default function CharacterCount() {
    let [Len , setLen] = useState(0)
    let handleChange = (e) =>{
        setLen(e.target.value.length)
    }
    return (
        <>
            <input type="text" onChange={handleChange}></input>
            <h3>No. of Characters typed : {Len}</h3>
        </>
    )
}
