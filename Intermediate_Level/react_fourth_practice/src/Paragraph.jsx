import { useState } from "react"

export default function Paragraph() {

    let [isHidden , setIsHidden] = useState(false)
    let styles = {
       display : isHidden ? "none" : "block"
    }
    let handleClick = () =>{
        setIsHidden(!isHidden)
    }
    return (
        <div>
            <p style={styles}>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Natus aperiam quam ad placeat accusamus doloremque esse, fugiat, sunt, saepe repudiandae in omnis? Eveniet explicabo saepe enim eum, quo excepturi vitae.
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
            Qui rem hic incidunt cupiditate nisi laboriosam dolore tempore iure rerum id est, voluptatibus perferendis enim maiores officiis necessitatibus! Iste, corporis harum!
            </p>
            <button onClick={handleClick}>{isHidden ? "Reveal The Text" : "Hide This Text"}</button> 
        </div>
    )
}