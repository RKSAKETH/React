function printHello(event){
    console.log("Hello !")
    console.log(event)
}

function printBye(){
    console.log("Bye !")
}

function handleMouseOver(){
    console.log("Mouse is hovering on this para")
}

function handleDblClick(){
    console.log("Button is double clicked !")
}

export default function Button(){
    return (
        <div>
            <button onClick={printHello} >Click Me !</button>
            <p onClick={printBye} >This is a Para</p>
            <p onMouseOver={handleMouseOver}>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Doloribus repudiandae harum nihil porro saepe velit veniam ducimus, molestiae minima molestias, non excepturi quis reiciendis.
                Delectus vel soluta libero quos pariatur!
            </p>
            <button onDoubleClick={handleDblClick}>Double Click Me !</button>
        </div>
    )
}

