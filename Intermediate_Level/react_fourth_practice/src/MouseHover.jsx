import { useState } from "react";

export default function MouseHover() {
    let [isHover, setisHover] = useState(false)

    let handleMouseEnter = () =>{
        setisHover((currHover) => (true))
    }

    let handleMouseLeave = () => {
        setisHover((currHover) => (false))
    }

    let styles = {
        backgroundColor : isHover ? "blue" : "green" , 
        cursor : "pointer",
        height : "100px" ,
        width : "100px"
    }

    return (
        <div style={styles} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>This is the Text</div>
    )
}